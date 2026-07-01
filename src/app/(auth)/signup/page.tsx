import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { HeadingMD, BodySM, Caption } from "@/components/ui/typography";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign up",
};

export default function SignupPage() {
  return (
    <div>
      <HeadingMD as="h1">Start free</HeadingMD>
      <BodySM className="mt-2.5 text-text-muted">
        Create your account and personalize your Morning Brief.
      </BodySM>

      <form className="mt-9 space-y-5" aria-describedby="auth-notice">
        <div>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" type="text" placeholder="Marcus Chen" autoComplete="name" disabled />
        </div>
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
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" autoComplete="new-password" disabled />
        </div>
        <Button type="submit" className="w-full" disabled>
          Create account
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
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-accent-primary transition-colors hover:text-accent-primary-hover"
        >
          Log in
        </Link>
      </Caption>

      <Caption className="mt-5 block text-center leading-relaxed text-text-muted">
        By signing up, you agree to our Terms and Privacy Policy. Not investment
        advice.
      </Caption>
    </div>
  );
}
