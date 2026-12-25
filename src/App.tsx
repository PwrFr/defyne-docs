import { useState, useMemo } from "react";
import * as Icons from "defyne-icons";
import pkg from "../package.json";
import { toast } from "sonner";
import { useTheme } from "@/components/theme-provider";

// Strip the range prefix (e.g. "^2.0.1" -> "2.0.1").
const iconsVersion = pkg.dependencies["defyne-icons"].replace(/^[^\d]*/, "");

type PackageManager = "bun" | "npm" | "pnpm" | "yarn";

export default function App() {
  const [search, setSearch] = useState("");
  const [size, setSize] = useState(24);
  const [strokeWidth, setStrokeWidth] = useState(2);
  const { resolvedTheme } = useTheme();
  // null = follow the theme until the user picks a color.
  const [color, setColor] = useState<string | null>(null);
  const themeColor = resolvedTheme === "dark" ? "#fafafa" : "#0a0a0a";
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const [activePm, setActivePm] = useState<PackageManager>("bun");
  const [copiedInstall, setCopiedInstall] = useState(false);

  // Filter out non-component exports if any exist
  const iconList = useMemo(() => {
    return Object.entries(Icons).filter(
      ([key, value]) => typeof value === "function" && key !== "default",
    );
  }, []);

  const filteredIcons = useMemo(() => {
    return iconList.filter(([name]) =>
      name.toLowerCase().includes(search.toLowerCase().trim()),
    );
  }, [iconList, search]);

  const installCommands: Record<PackageManager, string> = {
    bun: "bun add ",
    npm: "npm install ",
    pnpm: "pnpm add ",
    yarn: "yarn add ",
  };

  const copyToClipboard = (text: string, iconName?: string) => {
    toast.info(iconName ? `Copied ${iconName}!` : `Copied!`);
    navigator.clipboard.writeText(text);
    if (iconName) {
      setCopiedName(iconName);
      setTimeout(() => setCopiedName(null), 2000);
    } else {
      setCopiedInstall(true);
      setTimeout(() => setCopiedInstall(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary selection:text-primary-foreground">
      {/* Hero Header */}
      <header id="introduction" className="scroll-mt-12">
        <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
          <div className="flex flex-col items-center text-center">
            {/* <span className="rounded-full bg-muted px-3.5 py-1 text-xs font-semibold tracking-wide text-muted-foreground">
              v{iconsVersion} • Open Source
            </span> */}
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl text-indigo-600 dark:text-indigo-500">
              Defyne Icons
            </h1>
            <p className="mt-3 max-w-xl text-base text-muted-foreground sm:text-lg">
              A clean, modern React icon library customizable with Tailwind CSS,
              stroke width, and arbitrary sizes.
            </p>

            {/* Installation Box */}
            <div
              id="installation"
              className="mt-8 w-full max-w-lg scroll-mt-16"
            >
              <div className="flex gap-2 border border-b-0 bg-muted p-1.5 rounded-t-xl text-xs font-medium">
                {(["bun", "npm", "pnpm", "yarn"] as PackageManager[]).map(
                  (pm) => (
                    <button
                      key={pm}
                      onClick={() => setActivePm(pm)}
                      className={`rounded-lg px-3 py-1 transition-colors ${
                        activePm === pm
                          ? "bg-background text-foreground shadow-sm font-semibold"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {pm}
                    </button>
                  ),
                )}
              </div>
              <div className="flex items-center justify-between rounded-b-xl border bg-card px-4 py-3 text-left font-mono text-sm text-card-foreground shadow-sm">
                <code>{installCommands[activePm]} defyne-icons</code>
                <button
                  onClick={() =>
                    copyToClipboard(installCommands[activePm] + "defyne-icons")
                  }
                  className="rounded-md border bg-secondary px-2.5 py-1 text-xs font-sans text-secondary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {copiedInstall ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <section
        id="icons"
        className="mx-auto w-full max-w-6xl scroll-mt-12 px-4 py-10 sm:px-6"
      >
        {/* Controls Toolbar */}
        <div className="sticky top-16 z-40 mb-8 rounded-2xl border bg-background/80 p-4 shadow-sm backdrop-blur-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Icons.Search
                size={20}
                className="pointer-events-none absolute left-3.5 top-3 text-muted-foreground"
              />
              <input
                type="text"
                // placeholder={`Search ${iconList.length} icons...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-input bg-transparent py-2.5 pl-10 pr-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-ring focus:ring-3 focus:ring-ring/50 dark:bg-input/30"
              />
            </div>

            {/* Interactive Toggles */}
            <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-muted-foreground">
              {/* Size Slider */}
              <div className="flex items-center gap-2">
                <span>Size:</span>
                <input
                  type="range"
                  min="16"
                  max="48"
                  step="4"
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="h-1.5 w-24 cursor-pointer accent-primary"
                />
                <span className="w-8 font-mono text-foreground">{size}px</span>
              </div>

              {/* Stroke Width Slider */}
              <div className="flex items-center gap-2">
                <span>Stroke:</span>
                <input
                  type="range"
                  min="1"
                  max="3"
                  step="0.5"
                  value={strokeWidth}
                  onChange={(e) => setStrokeWidth(Number(e.target.value))}
                  className="h-1.5 w-20 cursor-pointer accent-primary"
                />
                <span className="w-6 font-mono text-foreground">
                  {strokeWidth}
                </span>
              </div>

              {/* Color Picker */}
              <div className="flex items-center gap-2">
                <span>Color:</span>
                <input
                  type="color"
                  value={color ?? themeColor}
                  onChange={(e) => setColor(e.target.value)}
                  className="h-7 w-7 cursor-pointer rounded-lg border bg-transparent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Icons Grid */}
        {filteredIcons.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {filteredIcons.map(([name, IconComponent]) => (
              <button
                key={name}
                onClick={() =>
                  copyToClipboard(
                    `<${name} size={${size}} strokeWidth={${strokeWidth}} />`,
                    name,
                  )
                }
                className="group relative flex flex-col items-center justify-center rounded-xl border bg-card text-card-foreground p-5 text-center transition-all duration-150 hover:-translate-y-0.5 hover:border-ring hover:bg-accent hover:shadow-md active:translate-y-0"
              >
                <div
                  className="flex items-center justify-center transition-transform group-hover:scale-110"
                  style={{ width: 56, height: 56 }}
                >
                  <IconComponent
                    size={size}
                    strokeWidth={strokeWidth}
                    style={{ stroke: color ?? themeColor }}
                  />
                </div>
                <span
                  className={`mt-3 truncate w-full text-xs font-medium group-hover:text-foreground ${
                    copiedName === name
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {copiedName === name ? "Copied!" : name}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed p-12 text-center">
            <p className="text-sm text-muted-foreground">
              No icons matching "
              <span className="font-semibold text-foreground">{search}</span>"
            </p>
            <button
              onClick={() => setSearch("")}
              className="mt-3 text-xs font-semibold text-primary hover:underline"
            >
              Clear search filter
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
