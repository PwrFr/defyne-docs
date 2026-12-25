import { Box, Github } from "defyne-icons";
import pkg from "../package.json";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const iconsVersion = pkg.dependencies["defyne-icons"].replace(/^[^\d]*/, "");

const NPM_URL = "https://www.npmjs.com/package/defyne-icons";
const GITHUB_URL = "https://github.com/PwrFr/defyne-docs";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#introduction" className="flex items-center gap-2">
          <span className="text-sm font-semibold">Defyne Icons</span>
          <span className="text-xs text-muted-foreground">v{iconsVersion}</span>
        </a>

        <nav className="flex items-center gap-1">
          <a
            href={NPM_URL}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: "ghost", size: "sm" })}
          >
            <Box />
            npm
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className={buttonVariants({ variant: "ghost", size: "icon" })}
          >
            <Github />
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
