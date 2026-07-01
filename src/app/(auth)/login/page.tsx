import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { HeadingMD, BodySM, Caption } from "@/components/ui/typography";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in",
};

export default function LoginPage() {
  return (
    <div>
      <HeadingMD as="h1">Welcome back</HeadingMD>
      <BodySM className="mt-2.5 text-text-muted">Log in to your AlphaSignal account.</BodySM>

      <form className="mt-9 space-y-5" aria-describedby="auth-notice">
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            disabled
          />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <Label htmlFor="password">Password</Label>
            <Link
              href="#"
              className="text-xs text-accent-primary transition-colors hover:text-accent-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:rounded-sm"
            >
              Forgot password?
            </Link>
          </div>
          <Input id="password" type="password" autoComplete="current-password" disabled />
        </div>
        <Button type="submit" className="w-full" disabled>
          Log in
        </Button>
        <Caption id="auth-notice" className="block text-center">
          Authentication will be enabled in a future release.
        </Caption>
      </form>

      <div className="relative my-9">
        <div className="absolute inset-0 flex items-center" aria-hidden>
          <div className="w-full border-t border-border-subtle" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-bg-base px-3 text-xs text-text-muted">or</span>
        </div>
      </div>

      <Button variant="secondary" className="w-full" disabled>
        Continue with Google
      </Button>

      <Caption className="mt-9 block text-center">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-medium text-accent-primary transition-colors hover:text-accent-primary-hover"
        >
          Sign up
        </Link>
      </Caption>
    </div>
  );
}
