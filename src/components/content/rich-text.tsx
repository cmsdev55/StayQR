import Link from "@/components/link";
import { Fragment } from "react";

/** Renders the guides' inline markup: **bold**, [text](/path) and `code`. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|`[^`]+`)/g);
  return (
    <>
      {parts.map((p, i) => {
        const bold = p.match(/^\*\*([^*]+)\*\*$/);
        if (bold) {
          // **[text](/path)**: a bold link
          const inner = bold[1].match(/^\[([^\]]+)\]\(([^)]+)\)$/);
          if (inner) {
            return inner[2].startsWith("/") ? (
              <strong key={i} className="font-semibold text-fg"><Link href={inner[2]} className="underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-fg">{inner[1]}</Link></strong>
            ) : (
              <strong key={i} className="font-semibold text-fg"><a href={inner[2]} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4">{inner[1]}</a></strong>
            );
          }
          return <strong key={i} className="font-semibold text-fg">{bold[1]}</strong>;
        }
        const code = p.match(/^`([^`]+)`$/);
        if (code) return <code key={i} className="break-all rounded-sm bg-bg-raised px-1 py-0.5 font-mono text-[0.88em] text-fg">{code[1]}</code>;
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const internal = link[2].startsWith("/");
          return internal ? (
            <Link key={i} href={link[2]} className="text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-fg">{link[1]}</Link>
          ) : (
            <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className="text-fg underline decoration-line-strong underline-offset-4">{link[1]}</a>
          );
        }
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}
