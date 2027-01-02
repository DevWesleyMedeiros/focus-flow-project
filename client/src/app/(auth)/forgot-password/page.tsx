"use client";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "../../../schemas/authSchemas";
import { authService } from "../../../lib/api/authService";
export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<{ email: string }>({
    resolver: zodResolver(forgotPasswordSchema),
  });
  const submit = async ({ email }: { email: string }) => {
    try {
      setError("");
      await authService.forgotPassword(email);
      setSent(true);
    } catch {
      setError("Não foi possível processar a solicitação. Tente novamente.");
    }
  };
  return (
    <main className="bg-background min-h-screen flex items-center justify-center">
      <section className="w-full max-w-md px-8">
        <div className="bg-surface p-8 rounded-xl shadow-md border border-outline-variant">
          <h1 className="text-primary text-3xl">FocusFlow</h1>
          <h2 className="my-4 text-primary">Recupere sua senha</h2>
          {sent ? (
            <p aria-live="polite" className="text-on-surface">
              Se o e-mail informado estiver cadastrado, você receberá instruções
              para redefinir sua senha.
            </p>
          ) : (
            <form noValidate onSubmit={handleSubmit(submit)}>
              <label htmlFor="email" className="block mb-2 text-on-surface">
                E-mail{" "}
                <input
                  id="email"
                  type="email"
                  disabled={isSubmitting}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  placeholder="Seu email cadastrado"
                  className="w-full p-3 mt-1 border border-outline-variant rounded outline-none text-on-surface focus:ring-2 focus:ring-primary focus:border-transparent"
                  {...register("email")}
                />
              </label>
              {errors.email && (
                <p id="email-error" className="text-error">
                  {errors.email.message}
                </p>
              )}
              {error && (
                <p aria-live="polite" className="text-error">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-5 bg-primary p-3 rounded"
              >
                {isSubmitting ? "Enviando..." : "Enviar instruções"}
              </button>
            </form>
          )}
          <Link
            href="/login"
            className="block mt-6 text-primary hover:underline"
          >
            Voltar para o login
          </Link>
        </div>
      </section>
    </main>
  );
}
