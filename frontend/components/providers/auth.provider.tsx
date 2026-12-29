"use client";

import $api from "@/http/api";
import { getFingerprint } from "@/lib/fingerprint";
import { getToken, removeToken, setToken } from "@/lib/token";
import { useUser } from "@/store/useUser";
import { ChildProps, IUser } from "@/types";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { toast } from "sonner";

const AuthProvider = ({ children }: ChildProps) => {
  const router = useRouter();
  const { setUser } = useUser();

  const checkAuth = async () => {
    const { visitorId } = await getFingerprint();
    try {
      const { data } = await $api.post("/auth/refresh", {
        fingerprint: visitorId,
      });
      setToken({ accessToken: data.accessToken });
      setUser(data.user);
    } catch (error) {
      // @ts-ignore
      toast.error(error.response?.data?.message);
      removeToken();
    }
  };

  useEffect(() => {
    const token = getToken();
    if (token) {
      checkAuth();
    } else {
      router.push("/auth");
    }
  }, []);

  return <div>{children}</div>;
};

export default AuthProvider;
