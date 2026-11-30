export interface IAuthUser {
  id: number;
  uuid: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  role: "customer" | "admin" | "superadmin";
  emailVerifiedAt?: string | null;
  isActive?: boolean;
}

export interface IRegisterDTO {
  name?: string;
  firstName?: string;
  lastName?: string;
  email: string;
  password: string;
  phone?: string;
}

export interface IVerifyEmailDTO {
  token: string;
}

export interface ILoginDTO {
  email: string;
  password: string;
}

export interface ILoginResponse {
  token: string;
  user: IAuthUser;
}
