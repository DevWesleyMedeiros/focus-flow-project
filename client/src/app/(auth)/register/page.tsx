"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../../schemas/authSchemas";
import { authService } from "../../../lib/api/authService";
type Values = {
  displayName: string;
  email: string;
  password: string;
  confirmPassword: string;
};
export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(registerSchema) });
  const submit = async (data: Values) => {
    try {
      setError("");
      await authService.register(data);
      router.push("/login");
    } catch {
      setError(
        "Não foi possível criar a conta. Confira os dados e tente novamente.",
      );
    }
  };
  return (
    <main className="bg-background min-h-screen flex items-center justify-center ">
      <section className="w-full max-w-[420px] px-6">
        <div className="bg-surface-container p-8 rounded-xl">
          <h1 className="text-primary text-3xl mb-6">Pomodoro Timer</h1>
          <h2 className="text-xl mb-2 text-primary">Crie sua conta</h2>
          <p className="mb-5 text-on-surface">
            Comece sua jornada. Gerencie seu tempo de estudos.
          </p>
          <form
            noValidate
            aria-busy={isSubmitting}
            onSubmit={handleSubmit(submit)}
            className="space-y-4 text-on-surface"
          >
            {// placeholder, label, input, type
            (
              [
                ["displayName", "Seu nome", "Nome", "text"],
                ["email", "Seu@email", "E-mail", "email"],
                ["password", "Digite sua senha", "Senha", "password"],
                [
                  "confirmPassword",
                  "Confirme sua senha",
                  "Confirme sua senha",
                  "password",
                ],
              ] as const
            ).map(([name, placeholder, label, type]) => (
              <div key={name}>
                <label htmlFor={name}>{label}</label>
                <input
                  id={name}
                  type={type}
                  disabled={isSubmitting}
                  aria-invalid={!!errors[name]}
                  aria-describedby={errors[name] ? `${name}-error` : undefined}
                  placeholder={placeholder}
                  className="w-full p-3 rounded bg-surface-container-low outline-outline-variant focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  {...register(name)}
                />
                {errors[name] && (
                  <p id={`${name}-error`} className="text-error">
                    {errors[name]?.message}
                  </p>
                )}
              </div>
            ))}
            <p className="text-sm text-on-surface">
              Senha: 8–15 caracteres, com maiúscula, minúscula, número e
              caractere especial.
            </p>
            {error && (
              <p aria-live="polite" className="text-error">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary p-3 rounded text-on-primary hover:bg-primary-container focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
            >
              {isSubmitting ? "Criando..." : "Criar conta"}
            </button>
          </form>
          <p className="mt-6 text-center">
            Já possui conta?{" "}
            <Link href="/login" className="text-primary hover:underline">
              Entrar
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
