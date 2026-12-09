
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import { Container } from "@/components/layout/Section";
import { Logo } from "@/components/ui/Logo";
import { navigation } from "@/content/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();

  const [openedOn, setOpenedOn] = useState<string | null>(null);

  const open = openedOn === pathname;

  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    const main = document.querySelector("main");
    const footer = document.querySelector("footer");

    document.body.style.overflow = "hidden";

    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    // Move focus into the mobile navigation.
    const firstLink =
      headerRef.current?.querySelector<HTMLAnchorElement>(
        "#mobile-menu a[href]"
      );

    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenedOn(null);
        buttonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !headerRef.current) {
        return;
      }

      const items = Array.from(
        headerRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), #mobile-menu a[href]'
        )
      ).filter((element) => element.offsetParent !== null);

      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === first
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === last
      ) {
        event.preventDefault();
        first.focus();
      }
    };

    const wide = window.matchMedia("(min-width: 1024px)");

    const onWide = () => {
      if (wide.matches) {
        setOpenedOn(null);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onWide);

    return () => {
      document.body.style.overflow = previousOverflow;

      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");

      document.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href ||
    (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-line"
    >
      <div className="glass">
        <Container className="flex h-16 items-center justify-between">
          {/* Brand */}
          <Link
            href="/"
            aria-label="NoL home"
            className="inline-flex min-h-11 items-center"
            onClick={() => setOpenedOn(null)}
          >
            <Logo />
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:block"
          >
            <ul className="flex gap-1">
              {navigation.map((item) => {
                const active = isActive(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex h-16 items-center px-3 text-sm transition-colors duration-150",
                        "after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:bg-blue after:transition-transform after:duration-200",
                        active
                          ? "text-fg after:scale-x-100"
                          : "text-secondary after:scale-x-0 hover:text-fg hover:after:scale-x-100"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Mobile menu button */}
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() =>
              setOpenedOn(open ? null : pathname)
            }
          >
            {open ? (
              <X aria-hidden="true" className="size-5" />
            ) : (
              <Menu aria-hidden="true" className="size-5" />
            )}
          </button>
        </Container>
      </div>

      {/* Mobile navigation */}
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="page-enter absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg lg:hidden"
        >
          <Container>
            <ul>
              {navigation.map((item, index) => {
                const active = isActive(item.href);

                return (
                  <li
                    key={item.href}
                    className="border-b border-line"
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenedOn(null)}
                      className={cn(
                        "flex min-h-16 items-center justify-between text-xl",
                        active ? "text-blue" : "text-fg"
                      )}
                    >
                      {item.label}

                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-muted"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </nav>
      )}
    </header>
  );
}
