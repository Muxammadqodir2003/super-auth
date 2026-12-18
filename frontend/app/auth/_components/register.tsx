"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { registerSchema } from "@/lib/validation";
import { useMutation } from "@tanstack/react-query";
import { useAuthState } from "@/store/useAuthState";
import { axiosClient } from "@/http";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { useEmailStore } from "@/store/useEmail";

const Register = () => {
  const { setAuthState } = useAuthState();
  const { setEmail } = useEmailStore();

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      bio: "",
      password: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (userData: z.infer<typeof registerSchema>) => {
      const { data } = await axiosClient.post("/auth/register", userData);
      return data;
    },
    onSuccess: (data, variables) => {
      toast.success(data?.message);
      setEmail(data?.email ?? variables.email);
      setAuthState("verify");
    },
  });

  function onSubmit(data: z.infer<typeof registerSchema>) {
    mutate(data);
  }

  return (
    <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="mb-2 text-center">
        <h2 className="text-2xl font-bold">Register</h2>
      </div>
      <FieldGroup className="">
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="email" className="text-slate-300">
                Email address
              </FieldLabel>
              <Input
                {...field}
                disabled={isPending}
                id="email"
                aria-invalid={fieldState.invalid}
                placeholder="Enter your email address"
                className="bg-[#242f3d] border-transparent text-white focus-visible:ring-[#5288c1]"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="password" className="text-slate-300">
                Password
              </FieldLabel>
              <Input
                {...field}
                type="password"
                disabled={isPending}
                id="password"
                aria-invalid={fieldState.invalid}
                placeholder="Enter your password"
                className="bg-[#242f3d] border-transparent text-white focus-visible:ring-[#5288c1]"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="firstName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="firstName" className="text-slate-300">
                First Name
              </FieldLabel>
              <Input
                {...field}
                disabled={isPending}
                id="firstName"
                placeholder="Enter your first name"
                aria-invalid={fieldState.invalid}
                className="bg-[#242f3d] border-transparent text-white focus-visible:ring-[#5288c1]"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="lastName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="lastName" className="text-slate-300">
                Last Name
              </FieldLabel>
              <Input
                {...field}
                disabled={isPending}
                id="lastName"
                placeholder="Enter your last name"
                aria-invalid={fieldState.invalid}
                className="bg-[#242f3d] border-transparent text-white focus-visible:ring-[#5288c1]"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="bio"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="bio" className="text-slate-300">
                Bio
              </FieldLabel>
              <Input
                {...field}
                id="bio"
                disabled={isPending}
                placeholder="Enter your bio"
                aria-invalid={fieldState.invalid}
                className="bg-[#242f3d] border-transparent text-white focus-visible:ring-[#5288c1]"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <div className="flex justify-end pt-1">
          <p
            className="text-sm font-medium "
            onClick={() => {
              setAuthState("login");
            }}
          >
            Already have an account?{" "}
            <span className="text-[#5288c1] hover:text-[#7bb0e8] hover:underline transition-all duration-200 cursor-pointer ml-1">
              Login
            </span>
          </p>
        </div>
        <Button
          type="submit"
          disabled={isPending}
          className="w-full bg-[#5288c1] hover:bg-[#467ab3] text-white font-medium rounded-lg transition-colors duration-200"
        >
          {isPending ? <Loader2 className="animate-spin" /> : "Register"}
        </Button>
      </FieldGroup>
    </form>
  );
};

export default Register;
