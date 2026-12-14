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

const Register = () => {
  const { setAuthState } = useAuthState()

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      bio: "",
    },
  });

  const { } = useMutation({
    mutationFn: async (data) => { },
  });

  function onSubmit(data: z.infer<typeof registerSchema>) { }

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
          name="firstName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="firstName" className="text-slate-300">
                First Name
              </FieldLabel>
              <Input
                {...field}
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
            onClick={() => { setAuthState("login") }}
          >
            Already have an account? <span className="text-[#5288c1] hover:text-[#7bb0e8] hover:underline transition-all duration-200 cursor-pointer ml-1">Login</span>
          </p>
        </div>
        <Button
          type="submit"
          className="w-full bg-[#5288c1] hover:bg-[#467ab3] text-white font-medium rounded-lg transition-colors duration-200"
        >
          Sign Up
        </Button>
      </FieldGroup>
    </form>
  );
};

export default Register;
