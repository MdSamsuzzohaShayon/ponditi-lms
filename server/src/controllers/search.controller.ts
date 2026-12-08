/* eslint-disable import/extensions */
/**
 * @controller for searching teachers
 *
 * Refactored from the original JavaScript controller:
 * - Config-driven association filters (DRY) instead of three copy-pasted blocks
 * - Pure, single-responsibility helpers for parsing / clause building
 * - Full TypeScript typings (no `any`)
 * - Password stripped at query level (never loaded, instead of mutated after fetch)
 * - `required: true` typo fixed (`require` did nothing)
 * - Invalid id tokens (e.g. "abc" or "1,,2") no longer produce NaN in SQL filters
 */

// Types come from `import type` — those are erased at compile time and
// produce no ESM output. Runtime values come from `require()` below.
import type { Request, Response } from 'express';
import type {
  Model,
  WhereOptions,
  IncludeOptions,
  ModelStatic,
} from 'sequelize';

const { Op } = require('sequelize');
const db = require('../models');
const { roles, types, scheduledClassStatus } = require('../config/keys.js');
const { Customer, Subject, ClassType, Review, Tuitionm } = db;

const { TEACHER } = roles;
const { ANY } = types;
const { APPROVED, INCOMPLETE } = scheduledClassStatus;

// ─────────────────────────────────────────────
//  Types
// ─────────────────────────────────────────────

/** Supported query-string parameters for the teacher search endpoint. */
interface TeacherSearchParams {
  location?: string;
  tutionplace?: string;
  TuitionmId?: string;
  SubjectId?: string;
  ClassTypeId?: string;
}

/** Maps one query param to one Sequelize association filter. */
interface AssociationFilterConfig {
  param: keyof TeacherSearchParams;
  /** Constructor type of a Sequelize model, without needing a runtime `Model` import. */
  // model: typeof import('sequelize').Model;
  model: ModelStatic<Model>;
  /** Nested-column reference used in the WHERE clause, e.g. "$Tuitionms.id$". */
  aliasedColumn: string;
}

/** Sentinel values that mean "no filter" for a given param. */
const NO_FILTER_VALUES: ReadonlySet<string> = new Set(['', ANY, '0']);

// ─────────────────────────────────────────────
//  Pure helpers
// ─────────────────────────────────────────────

/**
 * Normalizes a raw query value to a single string.
 * Repeated params (?id=1&id=2) are collapsed to their first occurrence —
 * list intent is expressed with commas (?id=1,2), matching the original logic.
 */
const toSingleString = (value: unknown): string | undefined => {
  if (value === undefined || value === null) return undefined;
  const normalized = Array.isArray(value) ? value[0] : value;
  return typeof normalized === 'string' ? normalized : String(normalized);
};

/** True when the param carries an actual filter value. */
const hasFilterValue = (value: string | undefined): value is string =>
  value !== undefined && !NO_FILTER_VALUES.has(value);

/** Copies the query string into a typed, normalized params object. */
const extractSearchParams = (query: Request['query']): TeacherSearchParams => ({
  location: toSingleString(query.location),
  tutionplace: toSingleString(query.tutionplace),
  TuitionmId: toSingleString(query.TuitionmId),
  SubjectId: toSingleString(query.SubjectId),
  ClassTypeId: toSingleString(query.ClassTypeId),
});

/**
 * Parses a raw comma-separated id list into unique, valid integers.
 * Invalid tokens ("abc", "", "1,,2") are dropped instead of becoming NaN
 * (the original pushed NaN into the WHERE clause, breaking the query).
 */
const parseIdList = (raw: string | undefined): number[] => {
  if (!hasFilterValue(raw)) return [];
  return Array.from(
    new Set(
      raw
        .split(',')
        .map((token) => Number.parseInt(token.trim(), 10))
        .filter((id) => Number.isInteger(id) && id > 0),
    ),
  );
};

/** District / address OR-filter; empty object when no usable location. */
const buildLocationFilter = (location: string | undefined): WhereOptions =>
  hasFilterValue(location)
    ? {
        [Op.or]: [
          { district: location },
          { presentaddress: { [Op.substring]: location } },
        ],
      }
    : {};

/** Tuition-place LIKE-filter; undefined when no usable value. */
const buildTuitionPlaceFilter = (tutionplace: string | undefined): WhereOptions =>
  hasFilterValue(tutionplace)
    ? { tutionplace: { [Op.like]: `%${tutionplace}%` } }
    : {};

/**
 * Builds the INNER-JOIN includes and their `$Alias.column$` WHERE entries
 * for every association param that carries ids. One config entry replaces
 * the three near-identical blocks of the original controller.
 */
const buildAssociationFilters = (
  params: TeacherSearchParams,
): { include: IncludeOptions[]; where: WhereOptions } => {
  const ASSOCIATION_FILTERS: AssociationFilterConfig[] = [
    { param: 'TuitionmId', model: Tuitionm, aliasedColumn: '$Tuitionms.id$' },
    { param: 'SubjectId', model: Subject, aliasedColumn: '$Subjects.id$' },
    { param: 'ClassTypeId', model: ClassType, aliasedColumn: '$ClassTypes.id$' },
  ];

  const include: IncludeOptions[] = [];
  const where: Record<string, unknown> = {};

  for (const { param, model, aliasedColumn } of ASSOCIATION_FILTERS) {
    const ids = parseIdList(params[param]);
    if (ids.length > 0) {
      include.push({ model, attributes: [], required: true });
      where[aliasedColumn] = ids;
    }
  }

  return { include, where };
};

/** Assembles the full Sequelize query for the teacher search. */
const buildTeacherSearchQuery = (
  params: TeacherSearchParams,
): { where: WhereOptions; include: IncludeOptions[]; attributes: object } => {
  const { include, where: associationWhere } = buildAssociationFilters(params);

  return {
    where: {
      // isActive: { [Op.or]: [INCOMPLETE, APPROVED] },
      role: TEACHER,
      // isAvailable: true,
      ...buildLocationFilter(params.location),
      ...buildTuitionPlaceFilter(params.tutionplace),
      ...associationWhere,
    },
    include: [
      { model: Review, as: 'Reviewtaker' },
      ...include,
    ],
    // Password never leaves the database — no post-fetch mutation needed.
    attributes: { exclude: ['password'] },
  };
};

// ─────────────────────────────────────────────
//  Controller
// ─────────────────────────────────────────────

const searchTeacher = async (
  req: Request,
  res: Response,
): Promise<Response> => {
  try {
    const params = extractSearchParams(
      req.query
      // {}
    );
    const searchQuery = buildTeacherSearchQuery(params);

    const teachers: Model[] = await Customer.findAll(searchQuery);

    if (teachers.length === 0) {
      return res.status(204).json({ msg: 'No teacher found' });
    }
    return res.status(200).json({ msg: 'teacher found', teachers });
  } catch (error) {
    console.error('[searchTeacher] Teacher search failed:', error);
    return res.status(500).json({ msg: 'Internal server error' });
  }
};

module.exports = { searchTeacher };