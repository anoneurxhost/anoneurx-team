import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import logo from "@/assets/logo.jpeg";

/** The parts shared by the team page and each member's page. */

export const Mark = ({ className }: { className?: string }) => <img src={logo} alt="" width={265} height={308} className={`w-auto ${className}`} />;

export const ProfileStyles = () => (
  <>
      {/* The site's dark theme colours every tag. Undo that here, at a weight that lets the classes below win. */}
      <style>{`
        :where(.profile-page) :is(h1, h2, h3, p, span, div, li, dt, dd, a) { color: inherit; }
        .profile-page ::selection { background: #d9c4ff; color: #21143f; }
        .profile-page :focus-visible { outline-color: #6a23d9; outline-offset: 4px; }
      `}</style>
  </>
);

export const EmailButton = ({ email }: { email: string }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };
  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy ${email}`}
      className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#2b2c30] pl-5 pr-4 text-[15px] font-medium text-white transition-transform duration-150 hover:bg-[#3a3b40] active:scale-[0.97]"
    >
      <span className="grid" aria-live="polite">
        {/* Both labels take up the same space, so the button doesn't change size. */}
        <span className={`col-start-1 row-start-1 transition duration-200 ${copied ? "-translate-y-2 opacity-0" : ""}`} aria-hidden={copied}>{email}</span>
        <span className={`col-start-1 row-start-1 transition duration-200 ${copied ? "" : "translate-y-2 opacity-0"}`} aria-hidden={!copied}>Copied</span>
      </span>
      <Icon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
    </button>
  );
};
