"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuthStore } from "@/store/auth.store";

const schema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  surname: z.string().optional(),
  email: z.string().email().min(8),
  password: z.string().min(1, "Password is required"),
  confirmPassword: z.string().min(1, "Confirm password is required")
}).refine((values) => values.password === values.confirmPassword, {
  path: ["confirmPassword"],
  message: "Confirm password does not match password"
});

type RegisterValues = z.infer<typeof schema>;

export function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const registerUser = useAuthStore((state) => state.register);
  const { register, handleSubmit, formState } = useForm<RegisterValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: RegisterValues) {
    try {
      await registerUser(values);
      toast.success("Account created. You can sign in now.");
      router.replace("/login");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Registration failed");
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Name" error={formState.errors.name?.message} {...register("name")} />
        <Input label="Surname" error={formState.errors.surname?.message} {...register("surname")} />
      </div>
      <Input label="Email" type="email" autoComplete="email" error={formState.errors.email?.message} {...register("email")} />
      <div className="relative">
        <Input label="Password" type={showPassword ? "text" : "password"} autoComplete="new-password" error={formState.errors.password?.message} {...register("password")} />
        <button type="button" className="absolute right-3 top-8 text-slate-400 hover:text-slate-700" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"}>
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      <Input label="Confirm password" type={showPassword ? "text" : "password"} autoComplete="new-password" error={formState.errors.confirmPassword?.message} {...register("confirmPassword")} />
      <Button className="w-full" disabled={formState.isSubmitting}>
        {formState.isSubmitting ? "Creating account..." : "Create account"}
      </Button>
      <p className="text-center text-sm text-slate-600">
        Already have an account? <Link className="font-semibold text-brand-700" href="/login">Sign in</Link>
      </p>
    </form>
  );
}
