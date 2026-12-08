// ─────────────────────────────────────────────
//  TYPES
// ─────────────────────────────────────────────

import { JSX, ReactNode } from "react";
import { IClassType } from "./classtype";
import { ISubject } from "./subject";
import { ITuitionm } from "./tuitionm";

export interface ISVGBaseProps {
    size?: number;
    color?: string;
}

export interface IDotsGridProps extends ISVGBaseProps {
    cols?: number;
    rows?: number;
    gap?: number;
    dotSize?: number;
}

export interface ICircleRingProps extends ISVGBaseProps {
    strokeWidth?: number;
    dashed?: boolean;
}

export interface IFilterOption {
    label: string;
    icon: JSX.Element | null;
    options: string[];
}

export interface ICourse {
    title: string;
    students: string;
    rating: number;
    price: number;
    level: string;
    instructor: {
        name: string;
        avatar: string;
    };
    image: string;
}

export interface ITestimonial {
    quote: string;
    author: string;
    role: string;
    avatar: string;
    rating: number;
}

export interface IInstructor {
    name: string;
    role: string;
    students: string;
    courses: number;
    subjects: string[];
    image: string;
}

export interface ICategory {
    icon: string;
    title: string;
    courses: number;
    color: string;
}


export interface IStatItemProps {
    number: string;
    label: string;
    s: Record<string, string>
}

export interface IResponseData {
    classTypes: IClassType[];
    subjects: ISubject[];
    tuitionms: ITuitionm[];
}

export interface IFeatureItem {
    icon: React.ReactElement;
    title: string;
    description: string;
  }
  

export type TStyle = Record<string, string>;


// ─── Generic resource item (the common shape across all 4 tabs) ───
/**
 * Anything that can be listed in the admin table must have at least
 * an id and a name. Other fields are resource-specific.
 */
export interface IResourceItem {
  id: number;
  name?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IColumn<T> {
  /** Property of T to display by default. Use `render` for custom UI. */
  key: keyof T;
  /** Column header label. */
  label: string;
  /** Width hint, e.g. "120px" / "auto". */
  width?: string;
  /** Hide column on small screens (xs). */
  hideOnMobile?: boolean;
  /** Custom cell renderer. */
  render?: (item: T) => ReactNode;
  /** Cell className override. */
  className?: string;
}


export type TError = unknown & {
  response?: {
    status?: number;
    data?: {
      msg?: string;
    };
  };
}