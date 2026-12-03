export interface IBackendCategory {
  id: number;
  uuid: string;
  name: string;
  slug: string;
  description?: string | null;
  isActive?: boolean;
  is_active?: boolean;
  parent_uuid?: string | null;
  meta?: Record<string, unknown> | null;
}

export interface ICreateCategoryDTO {
  name: string;
  slug?: string;
  parent_uuid?: string | null;
  is_active?: boolean;
  meta?: Record<string, unknown> | null;
}

export type IUpdateCategoryDTO = Partial<ICreateCategoryDTO>;
