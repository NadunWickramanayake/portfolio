"use client";

export default function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {}
  }
  return (
    <button
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      className="h-9 w-9 cursor-pointer rounded-full border border-line text-fg transition hover:border-accent"
    >
      ◐
    </button>
  );
}
