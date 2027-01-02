"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const subscribeToPortalRoot = () => () => {};
const getPortalRoot = () => document.body;
const getServerPortalRoot = () => null;

type NavigationLink = {
  label: string;
  href: string;
};

export default function MobileNavDrawer({
  links,
  primaryLink,
}: {
  links: NavigationLink[];
  primaryLink?: NavigationLink;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const portalRoot = useSyncExternalStore(
    subscribeToPortalRoot,
    getPortalRoot,
    getServerPortalRoot,
  );
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const restoreFocusOnClose = useRef(true);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const trigger = triggerRef.current;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      const currentPaddingRight =
        Number.parseFloat(getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = `${currentPaddingRight + scrollbarWidth}px`;
    }
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        restoreFocusOnClose.current = true;
        setIsOpen(false);
        return;
      }

      if (event.key === "Tab") {
        const focusableElements =
          panelRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled])',
          );
        if (!focusableElements?.length) {
          return;
        }

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === lastElement
        ) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      window.removeEventListener("keydown", handleKeyDown);
      if (restoreFocusOnClose.current) {
        trigger?.focus();
      }
      restoreFocusOnClose.current = true;
    };
  }, [isOpen]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/30 text-white transition-colors hover:bg-white/10 lg:hidden"
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-drawer"
        onClick={() => setIsOpen(true)}
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>
      {portalRoot && isOpen &&
        createPortal(
          <div
            id="mobile-nav-drawer"
            className="fixed inset-0 z-50 lg:hidden"
          >
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              className="absolute inset-0 bg-[#102641]/75"
              onClick={() => {
                restoreFocusOnClose.current = true;
                setIsOpen(false);
              }}
            />
            <aside
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="absolute inset-y-0 right-0 z-10 w-[min(85vw,22rem)] overflow-y-auto border-l border-white/10 bg-[#102641] px-6 pb-8 pt-5 text-white shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold tracking-wide text-amber-200">
                  SANDEEP GLOBAL
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10"
                  aria-label="Close navigation menu"
                  onClick={() => {
                    restoreFocusOnClose.current = true;
                    setIsOpen(false);
                  }}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Mobile navigation" className="mt-8 grid gap-2">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-lg px-3 py-3 text-base font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
                    onClick={() => {
                      restoreFocusOnClose.current = false;
                      setIsOpen(false);
                    }}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              {primaryLink && (
                <Link
                  href={primaryLink.href}
                  className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#245B9E] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1E4D84]"
                  onClick={() => {
                    restoreFocusOnClose.current = false;
                    setIsOpen(false);
                  }}
                >
                  {primaryLink.label}
                </Link>
              )}
            </aside>
          </div>,
          portalRoot,
        )}
    </>
  );
}
