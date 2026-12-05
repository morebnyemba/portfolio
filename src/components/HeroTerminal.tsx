"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { clientSites, contact, products, profile, services, stack } from "@/lib/data";
import TerminalWindow from "./TerminalWindow";
import TypingTerminal, { type TerminalLine } from "./TypingTerminal";

type Entry = { cmd: string; out: string[] };

const COMMANDS: Record<string, { help: string; run: () => string[] }> = {
  help: {
    help: "list commands",
    run: () =>
      Object.entries(COMMANDS).map(([name, c]) => `${name.padEnd(10)} ${c.help}`),
  },
  whoami: { help: "who I am", run: () => [profile.name, profile.role, profile.location] },
  projects: {
    help: "products I've built",
    run: () => [
      ...products.map((p) => `• ${p.name.padEnd(11)} ${p.category}`),
      `+ ${clientSites.length} client platforms — scroll to #work`,
    ],
  },
  stack: {
    help: "tools I use",
    run: () => stack.map((g) => `${g.title}: ${g.items.join(", ")}`),
  },
  services: {
    help: "ways to work together",
    run: () => services.map((s) => `• ${s.name.padEnd(16)} ${s.price} ${s.unit ?? ""}`.trimEnd()),
  },
  contact: {
    help: "how to reach me",
    run: () => [`whatsapp  ${contact.phoneDisplay}`, `email     ${contact.email}`, "type `hire` to open WhatsApp"],
  },
  hire: {
    help: "start a conversation",
    run: () => {
      window.open(contact.whatsapp, "_blank", "noopener");
      return ["Opening WhatsApp… talk soon."];
    },
  },
  clear: { help: "clear the screen", run: () => [] },
};

const intro: TerminalLine[] = [
  { type: "cmd", text: "status --live" },
  { type: "out", text: `✓ ${products.length} products in production` },
  { type: "out", text: `✓ ${clientSites.length} client platforms live` },
  { type: "out", text: "✓ Availability: open for new projects" },
  { type: "out", text: "Type `help` to explore ↓", dim: true },
];

export default function HeroTerminal() {
  const [ready, setReady] = useState(false);
  const [history, setHistory] = useState<Entry[]>([]);
  const [cleared, setCleared] = useState(false);
  const [value, setValue] = useState("");
  const [pastCmds, setPastCmds] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const onDone = useCallback(() => setReady(true), []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history, ready]);

  function submit(e: FormEvent) {
    e.preventDefault();
    const raw = value.trim();
    setValue("");
    setCursor(-1);
    if (!raw) return;
    setPastCmds((p) => [raw, ...p]);

    const name = raw.split(/\s+/)[0].toLowerCase();
    if (name === "clear") {
      setHistory([]);
      setCleared(true);
      return;
    }
    const cmd = COMMANDS[name];
    const out = cmd
      ? cmd.run()
      : name === "sudo"
        ? ["Nice try. But yes — I do have root on production. 😉"]
        : [`command not found: ${name}. Try \`help\`.`];
    setHistory((h) => [...h, { cmd: raw, out }]);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowUp" && pastCmds.length) {
      e.preventDefault();
      const next = Math.min(cursor + 1, pastCmds.length - 1);
      setCursor(next);
      setValue(pastCmds[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(next);
      setValue(next >= 0 ? pastCmds[next] : "");
    } else if (e.key === "Tab") {
      const match = Object.keys(COMMANDS).find((c) => value && c.startsWith(value.toLowerCase()));
      if (match) {
        e.preventDefault();
        setValue(match);
      }
    }
  }

  return (
    <TerminalWindow title="moreblessing@dev: ~">
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="h-[17rem] cursor-text overflow-y-auto pr-1 [scrollbar-width:thin]"
      >
        {!cleared && <TypingTerminal lines={intro} onDone={onDone} showFinalPrompt={false} />}

        {history.map((h, i) => (
          <div key={i} className="mt-4">
            <p>
              <span>$ </span>
              {h.cmd}
            </p>
            {h.out.map((line, j) => (
              <p key={j} className="hb-dim mt-1 whitespace-pre-wrap">
                {line}
              </p>
            ))}
          </div>
        ))}

        {ready && (
          <form onSubmit={submit} className={`flex items-center ${cleared && !history.length ? "" : "mt-4"}`}>
            <label htmlFor="hero-term" className="sr-only">
              Terminal command
            </label>
            <span aria-hidden>$&nbsp;</span>
            <input
              id="hero-term"
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              enterKeyHint="send"
              placeholder="help"
              className="min-w-0 flex-1 bg-transparent text-[16px] text-inherit caret-[var(--hb-fg)] outline-none placeholder:text-[color:var(--hb-fg-dim)] placeholder:opacity-50 sm:text-sm"
            />
          </form>
        )}
      </div>
    </TerminalWindow>
  );
}
