"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import {
  GitBranch,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTotalUnread } from "@/hooks/use-total-unread";

/**
 * WhatsApp-style bottom tab bar for phones (hidden on lg+).
 *
 * Chats · Orders · Contacts · Home, plus "More", which opens the full
 * sidebar drawer for everything else. While a chat is open on /inbox
 * the bar and the page header step aside, so the conversation fills
 * the screen like it does in WhatsApp.
 *
 * It reports its state on <html> (data-tabbar / data-chatopen); the
 * CSS in globals.css turns those into --tabbar-h / --header-h, which
 * the shell and the inbox use for their heights.
 */
export function MobileTabBar({ onMore }: { onMore: () => void }) {
  const t = useTranslations("Sidebar");
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const totalUnread = useTotalUnread();

  const chatOpen = pathname === "/inbox" && !!searchParams.get("c");

  useEffect(() => {
    const html = document.documentElement;
    html.dataset.tabbar = chatOpen ? "off" : "on";
    html.dataset.chatopen = chatOpen ? "on" : "off";
    return () => {
      delete html.dataset.tabbar;
      delete html.dataset.chatopen;
    };
  }, [chatOpen]);

  if (chatOpen) return null;

  const tabs = [
    { href: "/inbox", label: t("inbox"), icon: MessageSquare, badge: totalUnread },
    { href: "/pipelines", label: t("pipelines"), icon: GitBranch, badge: 0 },
    { href: "/contacts", label: t("contacts"), icon: Users, badge: 0 },
    { href: "/dashboard", label: t("dashboard"), icon: LayoutDashboard, badge: 0 },
  ];

  return (
    <nav
      aria-label={t("primaryNav")}
      className="kv-sidebar fixed inset-x-0 bottom-0 z-20 border-t border-border bg-sidebar pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="grid h-14 grid-cols-5">
        {tabs.map(({ href, label, icon: Icon, badge }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <li key={href}>
              <Link
                href={href}
                className={cn(
                  "flex h-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium",
                  active ? "text-white" : "text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "relative flex h-7 w-12 items-center justify-center rounded-full transition-colors",
                    active && "bg-white text-[#111111]",
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" />
                  {badge > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#3fae8c] px-1 text-[10px] font-semibold leading-none text-white">
                      {badge > 99 ? "99+" : badge}
                    </span>
                  )}
                </span>
                <span className="truncate">{label}</span>
              </Link>
            </li>
          );
        })}
        <li>
          <button
            type="button"
            onClick={onMore}
            className="flex h-full w-full flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground"
          >
            <span className="flex h-7 w-12 items-center justify-center">
              <Menu className="h-[18px] w-[18px]" />
            </span>
            <span>More</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
