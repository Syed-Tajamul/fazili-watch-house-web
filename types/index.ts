import type React from "react";

export interface ReactChildren {
  children?: React.ReactNode;
}

export interface KeyLabel<T = string, Y = string> {
  key: T;
  label: Y;
}

export type KeyLabelArray<T = string, Y = string> = Array<KeyLabel<T, Y>>;

export interface Paging {
  page: number;
  perPage: number;
}
