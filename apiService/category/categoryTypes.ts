export interface IBackendCategory {
  id: number;
  uuid: string;
  name: string;
  slug: string;
  description?: string | null;
  isActive: boolean;
}

export interface ICreateCategoryDTO {
  name: string;
  slug?: string;
  description?: string | null;
  isActive?: boolean;
}

export type IUpdateCategoryDTO = Partial<ICreateCategoryDTO>;
