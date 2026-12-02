import { useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { profile } from "@/lib/portfolio";
import { NAV_ITEMS } from "./nav";

export function CommandMenu({ open, setOpen }: { open: boolean; setOpen: (open: boolean) => void }) {
  const navigate = useNavigate();
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open, setOpen]);
  const go = (to: (typeof NAV_ITEMS)[number]["to"]) => {
    setOpen(false);
    void navigate({ to });
  };
  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Where would you like to go?" />
      <CommandList>
        <CommandEmpty>No matching destination.</CommandEmpty>
        <CommandGroup heading="Navigate">
          {NAV_ITEMS.map((item) => <CommandItem key={item.to} onSelect={() => go(item.to)}>{item.label}</CommandItem>)}
        </CommandGroup>
        <CommandGroup heading="Connect">
          <CommandItem onSelect={() => { window.location.href = `mailto:${profile.email}`; }}>Email {profile.email}</CommandItem>
          <CommandItem onSelect={() => window.open(profile.linkedin, "_blank", "noopener,noreferrer")}>LinkedIn</CommandItem>
          <CommandItem onSelect={() => window.open(profile.github, "_blank", "noopener,noreferrer")}>GitHub</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}