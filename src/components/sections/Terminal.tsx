"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Line = { text: string; label?: string; href?: string };
type Entry = { id: number; command: string; lines: Line[] };

const QUICK = ["help", "whoami", "tools", "certs", "contact"];
const ALIASES: Record<string, string> = { ls: "help", "?": "help", about: "whoami", skills: "tools", blog: "articles", email: "contact" };

/**
 * A small working terminal. `commands` is built on the server from the
 * site's own data; nothing is executed or sent anywhere.
 */
export function Terminal({ host, commands }: { host: string; commands: Record<string, Line[]> }) {
  const curl = `curl -sI https://${host}`;
  const [entries, setEntries] = useState<Entry[]>([{ id: 0, command: curl, lines: commands.headers }]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(0);
  const nextId = useRef(1);
  const log = useRef<HTMLDivElement>(null);

  // Keep the newest output in view (scrolls the terminal, never the page).
  useEffect(() => {
    if (nextId.current > 1 && log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [entries]);

  function answer(raw: string): Line[] {
    const typed = raw.toLowerCase();
    if (typed.startsWith("curl")) return commands.headers;
    if (typed.startsWith("sudo")) return [{ text: "Nice try. Least privilege applies here too." }];
    const name = Object.hasOwn(ALIASES, typed) ? ALIASES[typed] : typed;
    if (Object.hasOwn(commands, name)) return commands[name];
    return [{ text: `command not found: ${raw}. Type "help" to see what works.` }];
  }

  function run(raw: string) {
    const command = raw.trim();
    setValue("");
    if (!command) return;
    const past = [...history, command].slice(-30);
    setHistory(past);
    setCursor(past.length);
    if (command.toLowerCase() === "clear") return setEntries([]);
    const entry = { id: nextId.current++, command, lines: answer(command) };
    setEntries((prev) => [...prev, entry].slice(-20));
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const next = Math.min(history.length, Math.max(0, cursor + (e.key === "ArrowUp" ? -1 : 1)));
    setCursor(next);
    setValue(history[next] ?? "");
  }

  return (
    <figure data-spot className="spot border border-line bg-surface font-mono text-[0.8125rem] leading-relaxed">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span aria-hidden className="size-2.5 rounded-full bg-line-strong" />
        <span aria-hidden className="size-2.5 rounded-full bg-line-strong" />
        <span aria-hidden className="size-2.5 rounded-full bg-accent-fill" />
        <span className="label ml-2 text-subtle">terminal · try it</span>
      </div>

      <div ref={log} role="log" aria-label="Terminal output" tabIndex={0} className="h-72 space-y-4 overflow-y-auto overscroll-contain p-5">
        {entries.map((entry) => (
          <div key={entry.id} className={entry.id ? "pop-in" : undefined}>
            <p className="break-words text-subtle">
              <span className="text-accent">$</span> {entry.command}
            </p>
            <ul className="mt-2 space-y-1.5">
              {entry.lines.map((line, i) => (
                <li key={i} className="break-words text-muted">
                  {line.label && <span className="text-fg">{line.label}: </span>}
                  {line.href ? (
                    <Link href={line.href} className="text-fg underline decoration-accent underline-offset-4">
                      {line.text}
                    </Link>
                  ) : (
                    line.text
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
        }}
        className="flex items-center gap-2 border-t border-line px-5 focus-within:bg-surface-2"
      >
        <span aria-hidden className="text-accent">$</span>
        <input
          type="text"
          aria-label="Terminal command"
          placeholder="type help"
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={80}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          className="h-12 min-w-0 flex-1 bg-transparent text-base text-fg caret-accent outline-none placeholder:text-subtle md:text-[0.8125rem]"
        />
      </form>

      <div className="flex flex-wrap gap-2 border-t border-line px-5 py-3">
        {QUICK.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => run(c)}
            className="border border-line px-2.5 py-1 text-xs text-muted transition-colors hover:border-accent hover:text-fg"
          >
            {c}
          </button>
        ))}
      </div>
      <figcaption className="border-t border-line px-5 py-3 font-sans text-xs text-muted">
        The headers shown are the ones this site actually sends. Check them in your browser&apos;s dev tools.
      </figcaption>
    </figure>
  );
}
