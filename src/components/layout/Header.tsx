"use client";

import { Menu } from "lucide-react";
import { SearchBar } from "@/components/ui/SearchBar";
import { DarkModeToggle } from "@/components/ui/DarkModeToggle";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ProfileMenu } from "@/components/auth/ProfileMenu";
import { useAppDispatch } from "@/store/hooks";
import { toggleSidebar } from "@/store/slices/uiSlice";

export function Header() {
  const dispatch = useAppDispatch();

  return (
    <header className="glass-panel flex h-16 shrink-0 items-center gap-4 rounded-none border-x-0 border-t-0 px-4">
      <button
        type="button"
        aria-label="Toggle sidebar"
        onClick={() => dispatch(toggleSidebar())}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-foreground/50 hover:bg-surface-muted hover:text-[color:var(--neon-teal)]"
      >
        <Menu className="h-5 w-5" />
      </button>

      <SearchBar />

      <div className="ml-auto flex items-center gap-3">
        <LanguageSwitcher />
        <DarkModeToggle />
        <ProfileMenu />
      </div>
    </header>
  );
}
