"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { verifySchema } from "@/lib/validation";
import { useAuthState } from "@/store/useAuthState";
import { Loader2 } from "lucide-react";
import { axiosClient } from "@/http";
import { useEmailStore } from "@/store/useEmail";
import { toast } from "sonner";
import { useUser } from "@/store/useUser";
import { IUser } from "@/types";
import { setToken } from "@/lib/token";
import { useRouter } from "next/navigation";
import { getFingerprint } from "@/lib/fingerprint";

const otpSlotClassName =
  "size-11 text-base font-semibold bg-[#242f3d] border-white/10 text-white data-[active=true]:border-[#5288c1] data-[active=true]:ring-[#5288c1]/40";

const Verify = () => {
  const router = useRouter();

  const { setAuthState } = useAuthState();
  const email = useEmailStore((s) => s.email);
  const { setUser } = useUser();

  const form = useForm<z.infer<typeof verifySchema>>({
    resolver: zodResolver(verifySchema),
    defaultValues: {
      otp: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (otpData: z.infer<typeof verifySchema>) => {
      const { visitorId } = await getFingerprint();
      const { data } = await axiosClient.post<{
        user: IUser;
        accessToken: string;
        refreshToken: string;
      }>("/auth/verify-otp", {
        email,
        otp: otpData.otp,
        fingerprint: visitorId,
      });
      return data;
    },
    onSuccess: ({
      user,
      accessToken,
    }: {
      user: IUser;
      accessToken: string;
      refreshToken: string;
    }) => {
      toast.success("User has been successfully verified");
      setUser(user);
      setToken({ accessToken: accessToken });
      router.replace("/");
    },
  });

  function onSubmit(data: z.infer<typeof verifySchema>) {
    mutate(data);
  }

  return (
    <form id="form-verify-otp" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="mb-4 text-center">
        <h2 className="text-2xl font-bold">Verify OTP</h2>
        <p className="mt-1 text-sm text-slate-400">
          Enter the 6-digit code sent to your email
        </p>
      </div>
      <FieldGroup>
        <Controller
          name="otp"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid} className="items-center">
              <FieldLabel htmlFor="otp" className="text-slate-300">
                Verification Code
              </FieldLabel>
              <InputOTP
                id="otp"
                disabled={isPending}
                maxLength={6}
                pattern={REGEXP_ONLY_DIGITS}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                aria-invalid={fieldState.invalid}
                containerClassName="justify-center gap-2"
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} className={otpSlotClassName} />
                </InputOTPGroup>
                <InputOTPGroup>
                  <InputOTPSlot index={1} className={otpSlotClassName} />
                </InputOTPGroup>
                <InputOTPGroup>
                  <InputOTPSlot index={2} className={otpSlotClassName} />
                </InputOTPGroup>
                {/* <InputOTPSeparator /> */}
                <InputOTPGroup>
                  <InputOTPSlot index={3} className={otpSlotClassName} />
                </InputOTPGroup>
                <InputOTPGroup>
                  <InputOTPSlot index={4} className={otpSlotClassName} />
                </InputOTPGroup>
                <InputOTPGroup>
                  <InputOTPSlot index={5} className={otpSlotClassName} />
                </InputOTPGroup>
              </InputOTP>
              {fieldState.invalid && (
                <FieldError
                  className="text-center"
                  errors={[fieldState.error]}
                />
              )}
            </Field>
          )}
        />

        <Button
          type="submit"
          disabled={isPending}
          className="w-full bg-[#5288c1] hover:bg-[#467ab3] text-white font-medium rounded-lg transition-colors duration-200"
        >
          {isPending ? <Loader2 className="animate-spin" /> : "Verify"}
        </Button>
      </FieldGroup>
    </form>
  );
};

export default Verify;
