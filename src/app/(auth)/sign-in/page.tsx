"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { clearApiToken, getApiToken } from "@/lib/api";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const apiUrlMissing = !process.env.NEXT_PUBLIC_API_URL;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");

    if (apiUrlMissing) {
      setErrorMessage("Set NEXT_PUBLIC_API_URL in .env.local before signing in.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await authClient.signIn.email({ email, password });
      if (result.error) {
        const message = result.error.message || "Sign in failed. Check your credentials.";
        setErrorMessage(message);
        toast.error(message);
        return;
      }
      clearApiToken();
      await getApiToken(true);
      toast.success("Signed in successfully.");
      router.replace("/dashboard");
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "The sign-in request could not be completed.";
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <section className="w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
        <Link
          href="/"
          className="mb-6 flex items-center justify-center gap-2 font-heading text-xl font-bold text-foreground"
        >
          <Image
            src="/images/MentorLagbe_logo.png"
            alt=""
            width={36}
            height={36}
            className="size-9 shrink-0 rounded-lg object-cover"
          />
          MentorLagbe
        </Link>
        <h1 className="font-heading text-2xl font-bold text-foreground">Welcome back</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Sign in to open your MentorLagbe dashboard.
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          {apiUrlMissing && (
            <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
              Set NEXT_PUBLIC_API_URL in .env.local before signing in.
            </p>
          )}
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={isSubmitting || apiUrlMissing}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                disabled={isSubmitting || apiUrlMissing}
                className="pr-12"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((visible) => !visible)}
                disabled={isSubmitting || apiUrlMissing}
              >
                {showPassword
                  ? <EyeOff aria-hidden="true" />
                  : <Eye aria-hidden="true" />}
              </Button>
            </div>
          </div>

          {errorMessage && (
            <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {errorMessage}
            </p>
          )}

          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting || apiUrlMissing}>
            {isSubmitting ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-muted-foreground">
          New to MentorLagbe?{" "}
          <Link href="/sign-up" className="font-medium text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </section>
    </main>
  );
}
