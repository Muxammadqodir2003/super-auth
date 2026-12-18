"use client";

import $api from "@/http/api";
import { getToken, removeToken, setToken } from "@/lib/token";
import { useUser } from "@/store/useUser";
import { ChildProps, IUser } from "@/types";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

const AuthProvider = ({ children }: ChildProps) => {
  const router = useRouter();
  const { setUser } = useUser();
  const token = getToken();

  const checkAuth = async () => {
    try {
      const { data } = await $api.post("/auth/refresh");
      setToken({ accessToken: data.accessToken });
      setUser(data.user);
    } catch (error) {
      // @ts-ignore
      toast.error(error.response?.data?.message);
      removeToken();
    }
  };

  useEffect(() => {
    if (token) {
      checkAuth();
    } else {
      router.push("/auth");
    }
  }, [token]);

  return <div>{children}</div>;
};

export default AuthProvider;
