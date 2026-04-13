import { person } from "@/lib/content";

export function CollageFooter() {
  return (
    <footer className="bg-burgundy px-4 py-5 text-white sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="font-body text-sm font-medium">{person.name}</p>
        <p className="font-mono-ui text-[11px] uppercase tracking-[0.18em] text-white/90">
          © {new Date().getFullYear()} Portfolio
        </p>
      </div>
    </footer>
  );
}
