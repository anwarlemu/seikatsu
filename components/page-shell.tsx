import type { ReactNode } from "react";

type PageShellProps = {
  background: string;
  children: ReactNode;
};

export function PageShell({ background, children }: PageShellProps) {
  return (
    <main className="page" style={{ backgroundColor: background }}>
      <div className="mobile-only">
        <p>Seikatsu only works on desktop for now.</p>
      </div>
      <div className="desktop-only">
        <a
          className="corner top-right link"
          href="https://anwarlemu.netlify.app"
          target="_blank"
          rel="noopener noreferrer"
        >
          @ a.lemu
        </a>
        {children}
      </div>
    </main>
  );
}
