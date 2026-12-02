import { Hatch } from "./bracket-heading";
import { TerminalButton } from "./terminal-button";
import { footer, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-10">
      <Hatch />
      <div className="page-wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-xs">
        <span>
          [ {site.name} ] <span className="text-muted-foreground">© {new Date().getFullYear()}</span>
        </span>
        <span className="flex flex-wrap items-center gap-x-5 gap-y-1 text-muted-foreground">
          <TerminalButton />
          <a
            href="https://github.com/patch-gg/pixelfx"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            pixel fx by pixelfx
          </a>
          <span className="text-foreground">
            {footer.tagline}
            <span className="cursor-block !h-3 !w-2" aria-hidden="true" />
          </span>
        </span>
      </div>
    </footer>
  );
}
