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
import { loginSchema } from "@/lib/validation";
import { useMutation } from "@tanstack/react-query";
import { useAuthState } from "@/store/useAuthState";

const Login = () => {
    const { setAuthState } = useAuthState()

    const form = useForm<z.infer<typeof loginSchema>>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const { } = useMutation({
        mutationFn: async (data) => { },
    });

    function onSubmit(data: z.infer<typeof loginSchema>) { }

    return (
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="mb-2 text-center">
                <h2 className="text-2xl font-bold">Login</h2>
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
                    name="password"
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

                <div className="flex justify-end pt-1">
                    <p
                        className="text-sm font-medium text-[#5288c1] hover:text-[#7bb0e8] hover:underline transition-all duration-200 cursor-pointer"
                        onClick={() => { setAuthState("forgot-password") }}
                    >
                        Forgot password?
                    </p>
                </div>
                <Button
                    type="submit"
                    className="w-full bg-[#5288c1] hover:bg-[#467ab3] text-white font-medium rounded-lg transition-colors duration-200"
                >
                    Login
                </Button>
            </FieldGroup>
        </form>
    );
};

export default Login;
