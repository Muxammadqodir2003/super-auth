"use client";

import { getToken } from "@/lib/token";
import { ChildProps } from "@/types";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const AuthLayout = ({ children }: ChildProps) => {
  const token = getToken();
  const router = useRouter();

  useEffect(() => {
    if (token) {
      router.replace("/");
    }
  }, []);

  return <div>{children}</div>;
};

export default AuthLayout;
