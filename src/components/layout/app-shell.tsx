"use client";

import { Logo } from "@/components/brand/logo";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  Menu,
  Newspaper,
  Radio,
  Settings,
  Star,
  Sunrise,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";

const navItems = [
  { href: "/app", label: "Brief", icon: Sunrise, exact: true },
  { href: "/app/feed", label: "Feed", icon: Radio },
  { href: "/app/news", label: "Intelligence", icon: Newspaper },
  { href: "/app/watchlists", label: "Watchlists", icon: Star },
  { href: "/app/alerts", label: "Alerts", icon: Bell },
];

type AppSidebarProps = {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
  className?: string;
};

export function AppSidebar({ mobileOpen, onMobileClose, className }: AppSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname.startsWith(href);
  };

  const navLinkClass = (active: boolean) =>
    cn(
      "relative flex min-h-9 items-center gap-3 rounded-md px-3 text-sm transition-colors duration-[150ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus",
      active
        ? "bg-accent-primary-muted text-text-primary"
        : "text-text-secondary hover:bg-bg-surface-3 hover:text-text-primary",
    );

  const sidebarContent = (
    <>
      <div className="flex h-14 shrink-0 items-center border-b border-border-subtle px-5 lg:h-[var(--height-topbar)]">
        <Logo />
      </div>

      <nav className="flex-1 space-y-0.5 p-3" aria-label="App">
        {navItems.map((item) => {
          const active = isActive(item.href, item.exact);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onMobileClose}
              aria-current={active ? "page" : undefined}
              className={navLinkClass(active)}
            >
              {active ? (
                <span
                  className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-accent-primary"
                  aria-hidden
                />
              ) : null}
              <item.icon className="size-[18px] shrink-0" strokeWidth={1.75} aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="shrink-0 border-t border-border-subtle p-3">
        <Link
          href="/app/settings"
          onClick={onMobileClose}
          aria-current={pathname.startsWith("/app/settings") ? "page" : undefined}
          className={navLinkClass(pathname.startsWith("/app/settings"))}
        >
          <Settings className="size-[18px] shrink-0" strokeWidth={1.75} aria-hidden />
          Settings
        </Link>

        <div className="mt-3 rounded-lg border border-border-subtle bg-bg-surface-3/80 p-4">
          <p className="text-sm font-semibold tracking-[-0.01em] text-text-primary">
            Unlock Pro
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
            Unlimited signals, 50 watchlist tickers, and email alerts.
          </p>
          <Link
            href="/pricing"
            className={cn(buttonVariants({ size: "sm" }), "mt-4 w-full")}
            onClick={onMobileClose}
          >
            View plans
          </Link>
        </div>
      </div>
    </>
  );

  return (
    <>
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 hidden w-[var(--width-sidebar)] flex-col border-r border-border-subtle bg-bg-surface-1 lg:flex",
          className,
        )}
      >
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {mobileOpen ? (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-bg-overlay lg:hidden"
              onClick={onMobileClose}
              aria-label="Close menu"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
              className="fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-border-subtle bg-bg-surface-1 shadow-elevation-2 lg:hidden"
            >
              <div className="absolute right-2 top-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onMobileClose}
                  aria-label="Close navigation"
                >
                  <X className="size-5" />
                </Button>
              </div>
              {sidebarContent}
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
}

type AppTopBarProps = {
  onMenuClick?: () => void;
  userInitials?: string;
};

export function AppTopBar({ onMenuClick, userInitials = "AS" }: AppTopBarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-[var(--height-topbar-mobile)] items-center gap-2.5 border-b border-border-subtle bg-bg-surface-1/85 px-4 backdrop-blur-xl sm:gap-3 lg:h-[var(--height-topbar)] lg:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="shrink-0 lg:hidden"
        onClick={onMenuClick}
        aria-label="Open navigation menu"
      >
        <Menu className="size-5" />
      </Button>

      <button
        type="button"
        disabled
        className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-md border border-border-default bg-bg-surface-3 px-3 text-sm text-text-muted"
        aria-label="Search — coming soon"
      >
        <span className="truncate text-left">Search events, tickers, sectors…</span>
        <Badge variant="kbd" className="hidden shrink-0 sm:inline-flex">
          ⌘K
        </Badge>
      </button>

      <Badge
        variant="default"
        className="hidden shrink-0 gap-1.5 rounded-full px-3 py-1 md:inline-flex"
      >
        <span className="size-1.5 rounded-full bg-semantic-bull" aria-hidden />
        <span className="whitespace-nowrap">US Open · 2h 14m</span>
      </Badge>

      <div
        className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-bg-surface-4 text-xs font-semibold text-text-primary"
        role="img"
        aria-label="Account"
      >
        {userInitials}
      </div>
    </header>
  );
}

const mobileTabs = [
  { href: "/app", label: "Brief", icon: Sunrise, exact: true },
  { href: "/app/feed", label: "Feed", icon: Radio },
  { href: "/app/watchlists", label: "Lists", icon: Star },
  { href: "/app/alerts", label: "Alerts", icon: Bell },
];

export function MobileTabBar() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-bg-surface-1/95 backdrop-blur-xl lg:hidden"
      aria-label="Mobile navigation"
    >
      <div className="flex h-14 items-stretch pb-[env(safe-area-inset-bottom)]">
        {mobileTabs.map((tab) => {
          const active = tab.exact
            ? pathname === tab.href
            : pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-0.5 px-1 text-[10px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-focus",
                active ? "text-accent-primary" : "text-text-muted",
              )}
            >
              <tab.icon className="size-5" strokeWidth={1.75} aria-hidden />
              {tab.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

type AppShellProps = {
  children: ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen bg-bg-base">
      <AppSidebar mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <div className="lg:pl-[var(--width-sidebar)]">
        <AppTopBar onMenuClick={() => setMobileOpen(true)} />
        <main
          id="main-content"
          className="px-4 py-7 pb-24 sm:px-6 lg:px-8 lg:py-10 lg:pb-10"
        >
          {children}
        </main>
      </div>
      <MobileTabBar />
    </div>
  );
}
