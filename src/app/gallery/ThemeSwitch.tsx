"use client";

import { useState } from "react";
import { cx } from "@/lib/cx";

const themes = ["system", "light", "dark"] as const;
type Theme = (typeof themes)[number];

/** Gallery tool for checking both themes; the app itself follows the browser setting. */
export function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>("system");

  function select(next: Theme) {
    setTheme(next);
    if (next === "system") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", next);
  }

  return (
    <div role="group" aria-label="Theme" className="flex rounded-lg border border-line-soft bg-page p-1">
      {themes.map((name) => (
        <button
          key={name}
          type="button"
          aria-pressed={theme === name}
          onClick={() => select(name)}
          className={cx(
            "rounded-md px-3 py-1 text-sm font-medium capitalize",
            theme === name ? "bg-primary text-on-primary" : "text-ink-muted hover:text-ink",
          )}
        >
          {name}
        </button>
      ))}
    </div>
  );
}
