import type { IAuthUser } from "@/apiService/auth/authTypes";

export type IUserProfile = IAuthUser;
export type IAdminUser = IUserProfile;

export interface IUpdateProfileDTO {
  firstName?: string;
  lastName?: string;
  phone?: string | null;
}

export interface IChangePasswordDTO {
  currentPassword: string;
  newPassword: string;
}

export interface IAdminCreateUserDTO {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role?: "customer" | "admin";
}
