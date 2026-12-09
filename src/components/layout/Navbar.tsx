"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { LogOut, Menu, Settings, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { clearApiToken } from "@/lib/api";
import { toast } from "sonner";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Browse Tuitions", href: "/tuitions" },
  { label: "Pricing", href: "/pricing" },
  { label: "How It Works", href: "/how-it-works" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  if (pathname === "/" || pathname.startsWith("/dashboard")) {
    return null;
  }

  const user = session?.user;
  const role = user?.role;
  const visibleNavItems =
    user && role
      ? [...navItems, { label: "Dashboard", href: `/dashboard/${role}` }]
      : navItems;

  async function handleSignOut() {
    try {
      const result = await authClient.signOut();
      if (result.error) {
        toast.error(result.error.message || "Could not sign out.");
        return;
      }
      clearApiToken();
      toast.success("You have signed out.");
      router.replace("/");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not sign out.");
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-xl font-bold text-foreground"
          aria-label="MentorLagbe home"
        >
          <Image
            src="/images/MentorLagbe_logo.png"
            alt=""
            width={36}
            height={36}
            className="size-9 shrink-0 rounded-lg object-cover"
          />
          <span>MentorLagbe</span>
        </Link>

        <div className="ml-auto hidden items-center gap-1 lg:flex">
          {visibleNavItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-secondary text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 lg:ml-4">
          <ThemeToggle />
          {!isPending && user && role && (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    aria-label="Open profile menu"
                  />
                }
              >
                <Avatar>
                  <AvatarImage src={user.image || undefined} alt="" />
                  <AvatarFallback><UserRound aria-hidden="true" /></AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <div className="space-y-1 px-2 py-1.5">
                  <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                  <p className="pt-1 text-xs font-medium capitalize text-primary">
                    {role} · {user.plan} plan
                  </p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem render={<Link href="/dashboard/profile" />}>
                  <Settings aria-hidden="true" />
                  Update Profile
                </DropdownMenuItem>
                <DropdownMenuItem variant="destructive" onClick={() => void handleSignOut()}>
                  <LogOut aria-hidden="true" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          {!isPending && !user && (
            <div className="hidden items-center gap-1 lg:flex">
              <Button variant="ghost" size="lg" nativeButton={false} render={<Link href="/sign-in" />}>Sign In</Button>
              <Button variant="default" size="lg" nativeButton={false} render={<Link href="/sign-up" />}>Sign Up</Button>
            </div>
          )}
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-lg"
                  className="lg:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(85vw,320px)]">
              <SheetHeader className="pr-12">
                <SheetTitle>Navigation</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-4">
                {visibleNavItems.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <SheetClose
                      key={item.href}
                      nativeButton={false}
                      render={<Link href={item.href} />}
                    >
                      <span
                        className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                          isActive
                            ? "bg-secondary text-primary"
                            : "text-foreground hover:bg-muted"
                        }`}
                      >
                        {item.label}
                      </span>
                    </SheetClose>
                  );
                })}
              </div>
              {!isPending && !user && (
                <div className="mt-auto grid grid-cols-2 gap-2 border-t border-border p-4">
                  <SheetClose nativeButton={false} render={<Link href="/sign-in" />}>
                    <Button variant="outline" size="lg" className="w-full">Sign In</Button>
                  </SheetClose>
                  <SheetClose nativeButton={false} render={<Link href="/sign-up" />}>
                    <Button variant="default" size="lg" className="w-full">Sign Up</Button>
                  </SheetClose>
                </div>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
