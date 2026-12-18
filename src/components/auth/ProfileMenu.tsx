"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogOut, Pencil } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { signOut, updateProfile } from "@/store/slices/authSlice";

export function ProfileMenu() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [nameDraft, setNameDraft] = useState(user?.name ?? "");

  if (!user) return null;

  const initial = user.name.trim().charAt(0).toUpperCase() || "?";

  function saveName() {
    if (nameDraft.trim()) dispatch(updateProfile({ name: nameDraft.trim() }));
    setEditing(false);
  }

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Account menu"
        onClick={() => setOpen((o) => !o)}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--accent)] text-sm font-semibold text-[color:var(--accent)]"
        style={{ backgroundColor: `${user.avatarColor}22` }}
      >
        {initial}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.15 }}
              className="glass-panel absolute right-0 z-40 mt-2 w-60 rounded-xl p-3"
            >
              {editing ? (
                <div className="flex flex-col gap-2">
                  <label htmlFor="profile-name" className="text-xs font-medium text-foreground/60">
                    Display name
                  </label>
                  <input
                    id="profile-name"
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    className="rounded-lg border border-border-color bg-transparent px-2 py-1.5 text-sm outline-none focus:border-[color:var(--accent)]"
                    autoFocus
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={saveName}
                      className="flex-1 rounded-lg border border-[color:var(--accent)] bg-[color:var(--accent)]/10 px-2 py-1.5 text-xs font-medium text-[color:var(--accent)] hover:bg-[color:var(--accent)]/20"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(false)}
                      className="flex-1 rounded-lg border border-border-color px-2 py-1.5 text-xs text-foreground/60 hover:bg-surface-muted"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="px-1 pb-2">
                    <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
                    <p className="truncate text-xs text-foreground/50">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setNameDraft(user.name);
                      setEditing(true);
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-foreground/70 hover:bg-surface-muted"
                  >
                    <Pencil className="h-4 w-4" /> Edit profile
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch(signOut())}
                    className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-[color:var(--accent-rose)] hover:bg-[color:var(--accent-rose)]/10"
                  >
                    <LogOut className="h-4 w-4" /> Sign out
                  </button>
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
