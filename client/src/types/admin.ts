import { IClassType } from "./classtype";
import { ICustomer } from "./customer";
import { ISubject } from "./subject";
import { ITuitionm } from "./tuitionm";

export type TAdminTabKey = 'medium' | 'class-type' | 'subject' | 'users';

export interface IAdminTabConfig {
  key: TAdminTabKey;
  label: string;
  /** Eyebrow badge text, uppercase */
  badge: string;
  /** Section title — one word wrapped in gradient */
  titlePrefix: string;
  titleAccent: string;
  subtitle: string;
  /** Plural resource name shown in Add button + empty state */
  resourceName: string;
  /** Singular resource name for toast notifications */
  singularName: string;
  /** Backend collection root, e.g. /api/tuitionm */
  apiBase: string;
}

export interface IInitialData {
    classTypes: IClassType[];
    mediums: ITuitionm[];
    subjects: ISubject[];
    users: ICustomer[];
}