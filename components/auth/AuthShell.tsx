import { SignIn, SignUp } from "@clerk/nextjs";
import Link from "next/link";
import { Sparkles } from "lucide-react";

type AuthShellProps = {
  mode: "sign-in" | "sign-up";
};

const clerkAppearance = {
  elements: {
    rootBox: "w-full",
    cardBox: "w-full shadow-none",
    card: "w-full rounded-2xl border border-neutral-200 bg-white px-6 py-7 shadow-[0_24px_80px_rgba(23,23,23,0.10)] sm:px-8",
    headerTitle: "text-2xl font-semibold tracking-tight text-neutral-950",
    headerSubtitle: "text-sm leading-6 text-neutral-500",
    socialButtonsBlockButton:
      "h-11 rounded-lg border-neutral-200 text-sm font-medium text-neutral-800 shadow-none transition hover:bg-neutral-50 active:translate-y-px",
    dividerLine: "bg-neutral-200",
    dividerText: "text-xs font-medium text-neutral-400",
    formFieldLabel: "text-sm font-medium text-neutral-800",
    formFieldInput:
      "h-11 rounded-lg border-neutral-200 bg-white text-sm text-neutral-950 shadow-none transition focus:border-neutral-900 focus:ring-2 focus:ring-neutral-900/10",
    formButtonPrimary:
      "h-11 rounded-lg bg-neutral-950 text-sm font-semibold text-white shadow-none transition hover:bg-neutral-800 active:translate-y-px",
    footerActionText: "text-sm text-neutral-500",
    footerActionLink: "text-sm font-semibold text-neutral-950 hover:text-neutral-700",
    identityPreviewEditButton: "text-neutral-950",
  },
  layout: {
    socialButtonsPlacement: "top" as const,
    socialButtonsVariant: "blockButton" as const,
  },
};

export default function AuthShell({ mode }: AuthShellProps) {
  const isSignIn = mode === "sign-in";

  return (
    <main className="min-h-[100dvh] bg-[#f7f7f4] text-neutral-950">
      <div className="mx-auto grid min-h-[100dvh] w-full max-w-6xl grid-cols-1 lg:grid-cols-[0.92fr_1.08fr]">
        <section className="flex flex-col px-5 py-6 sm:px-8 lg:px-10">
          <Link href="/" className="inline-flex w-fit items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-neutral-950 text-white">
              <Sparkles className="size-4" />
            </span>
            <span className="text-sm font-semibold tracking-tight">Lumen</span>
          </Link>

          <div className="flex flex-1 items-center py-10">
            <div className="w-full max-w-md">
              <p className="mb-4 text-sm font-medium text-neutral-500">
                {isSignIn ? "Welcome back" : "Create your workspace"}
              </p>
              <h1 className="text-4xl font-semibold leading-none tracking-tight text-neutral-950 sm:text-5xl">
                {isSignIn ? "Continue your conversations." : "Start thinking with Lumen."}
              </h1>
              <p className="mt-5 max-w-sm text-base leading-7 text-neutral-600">
                Sign in to keep your chat history, assistant type, and model preferences tied to your account.
              </p>

              <div className="mt-10 grid grid-cols-3 gap-3 border-t border-neutral-200 pt-6">
                {["Learn", "Build", "Create"].map((item) => (
                  <div key={item} className="rounded-lg border border-neutral-200 bg-white/60 p-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center border-t border-neutral-200 bg-white/55 px-5 py-10 sm:px-8 lg:border-l lg:border-t-0 lg:px-12">
          <div className="w-full max-w-md">
            {isSignIn ? (
              <SignIn
                appearance={clerkAppearance}
                fallbackRedirectUrl="/chatbot"
                signUpUrl="/sign-up"
                signUpFallbackRedirectUrl="/chatbot"
              />
            ) : (
              <SignUp
                appearance={clerkAppearance}
                fallbackRedirectUrl="/chatbot"
                signInUrl="/sign-in"
                signInFallbackRedirectUrl="/chatbot"
              />
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
