"use client";

import { useState } from "react";

import { DEMO_ACCOUNT } from "@/mocks/accounts";
import { cn } from "@/lib/utils";
import { useShop } from "@/stores/shop";

import { Field, formText, primaryButton } from "./field";

type Mode = "entrar" | "criar" | "recuperar";

/** Sign in, sign up and password recovery. A sketch: passwords are never checked, sent or saved. */
export function AuthForm() {
  const signIn = useShop((shop) => shop.signIn);
  const signUp = useShop((shop) => shop.signUp);
  const [mode, setMode] = useState<Mode>("entrar");
  const [message, setMessage] = useState("");

  const change = (next: Mode) => {
    setMode(next);
    setMessage("");
  };

  const submit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = formText(data, "email");

    if (mode === "recuperar")
      return setMessage("Se houver uma conta com esse e-mail, o link de recuperação chega nele.");
    if (mode === "criar" && !signUp(formText(data, "name"), email))
      return setMessage("Já existe uma conta com esse e-mail. Use Entrar.");
    if (mode === "entrar" && !signIn(email))
      return setMessage("Não há conta com esse e-mail. Confira ou crie uma conta.");
  };

  return (
    <div>
      {mode === "recuperar" ? (
        <div>
          <h2 className="font-heading text-2xl">Recuperar senha</h2>
          <p className="mt-2 text-sm">Digite o e-mail da sua conta para receber um link.</p>
        </div>
      ) : (
        <div role="group" aria-label="Acesso" className="flex rounded-full bg-black/8 p-1">
          {(["entrar", "criar"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={mode === option}
              onClick={() => change(option)}
              className={cn(
                "h-10 flex-1 rounded-full text-sm font-medium",
                mode === option && "bg-white shadow-sm",
              )}
            >
              {option === "entrar" ? "Já tenho conta" : "Criar conta"}
            </button>
          ))}
        </div>
      )}

      <form key={mode} onSubmit={submit} className="mt-6 space-y-4">
        {mode === "criar" && <Field label="Nome completo" name="name" autoComplete="name" />}
        <Field
          label="E-mail"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={mode === "entrar" ? DEMO_ACCOUNT.email : undefined}
        />
        {mode !== "recuperar" && (
          <Field
            label={mode === "criar" ? "Senha (mínimo de 8 caracteres)" : "Senha"}
            name="password"
            type="password"
            autoComplete="off"
            minLength={8}
            defaultValue={mode === "entrar" ? "demonstracao" : undefined}
          />
        )}
        {message && (
          <p role="alert" className="rounded-xl bg-white p-3 text-sm">
            {message}
          </p>
        )}
        <button type="submit" className={cn(primaryButton, "w-full")}>
          {{ entrar: "Entrar", criar: "Criar conta", recuperar: "Enviar link" }[mode]}
        </button>
      </form>

      <div className="mt-4 space-y-4 text-center text-sm">
        {mode !== "recuperar" && (
          <button
            type="button"
            disabled
            className="h-12 w-full rounded-full border border-black/25 font-medium opacity-60"
          >
            Continuar com Google (em breve)
          </button>
        )}
        {mode !== "criar" && (
          <button
            type="button"
            onClick={() => change(mode === "entrar" ? "recuperar" : "entrar")}
            className="py-2 underline underline-offset-4"
          >
            {mode === "entrar" ? "Esqueci minha senha" : "Voltar para entrar"}
          </button>
        )}
        <p>Demonstração: não use uma senha real. Qualquer uma funciona e nada é enviado.</p>
      </div>
    </div>
  );
}
