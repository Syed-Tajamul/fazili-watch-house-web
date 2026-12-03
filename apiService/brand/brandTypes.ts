export interface IBackendBrand {
  id: number;
  uuid: string;
  name: string;
  slug?: string;
  description?: string | null;
  logoUrl?: string | null;
  imageUrl?: string | null;
  isActive: boolean;
  meta?: Record<string, unknown> | null;
}

export interface ICreateBrandDTO {
  name: string;
  slug?: string;
  description?: string | null;
  logoUrl?: string | null;
  imageUrl?: string | null;
  isActive?: boolean;
  meta?: Record<string, unknown> | null;
}

export type IUpdateBrandDTO = Partial<ICreateBrandDTO>;
