import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

type FloatingNavItem = {
  label: string;
  href: string;
};

interface FloatingNavProps {
  items?: FloatingNavItem[];
}

const defaultItems: FloatingNavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const FloatingNav = ({ items = defaultItems }: FloatingNavProps) => {
  const [open, setOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  const toggle = () => setOpen((prev) => !prev);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      if (cardRef.current?.contains(target) || buttonRef.current?.contains(target)) {
        return;
      }
      close();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 transform">
      <div
        ref={cardRef}
        aria-hidden={!open}
        className={cn(
          "absolute bottom-20 left-1/2 w-64 -translate-x-1/2 rounded-2xl border border-white/10 bg-black/90 backdrop-blur-xl p-5 shadow-2xl transition-all duration-300",
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        )}
      >
        <nav>
          <ul className="flex flex-col gap-2">
            {items.map((item) => (
              <li key={item.href}>
                {item.href.startsWith('#') ? (
                  <a
                    href={item.href}
                    onClick={close}
                    className="flex items-center justify-center rounded-lg bg-white/5 border border-white/10 px-5 py-3 text-sm font-medium uppercase tracking-wide text-white transition-all duration-300 hover:bg-white/15 hover:border-white/20"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    to={item.href}
                    onClick={close}
                    className="flex items-center justify-center rounded-lg bg-white/5 border border-white/10 px-5 py-3 text-sm font-medium uppercase tracking-wide text-white transition-all duration-300 hover:bg-white/15 hover:border-white/20"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-label="Toggle navigation menu"
        onClick={toggle}
        className="group flex h-16 w-16 items-center justify-center rounded-full bg-white text-black shadow-xl transition-all duration-300 hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        <span className="sr-only">Toggle navigation</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={cn("h-8 w-8 transition-transform duration-300", open ? "rotate-45" : "rotate-0")}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14" />
          <path d="M12 5v14" className={cn(open ? "opacity-0" : "opacity-100")} />
        </svg>
      </button>
    </div>
  );
};

export default FloatingNav;

