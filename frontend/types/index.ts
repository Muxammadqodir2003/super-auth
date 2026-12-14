import { ReactNode } from "react";

export interface ChildProps {
  children: ReactNode;
}

export interface IError {
  response: { data: { message: string } };
}
