import { ReactNode } from "react";

export interface ChildProps {
  children: ReactNode;
}

export interface IError {
  response: { data: { message: string } };
}

export interface IUser {
  id: string;
  email: string;
  firstName: string;
  lastName?: string;
  bio?: string;
  isTwoFactorEnabled: boolean;
}
