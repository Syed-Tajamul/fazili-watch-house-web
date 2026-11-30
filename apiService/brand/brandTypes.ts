export interface IBackendBrand {
  id: number;
  uuid: string;
  name: string;
  slug?: string;
  description?: string | null;
  logoUrl?: string | null;
  imageUrl?: string | null;
  isActive: boolean;
}

export interface ICreateBrandDTO {
  name: string;
  slug?: string;
  description?: string | null;
  logoUrl?: string | null;
  imageUrl?: string | null;
  isActive?: boolean;
}

export type IUpdateBrandDTO = Partial<ICreateBrandDTO>;
