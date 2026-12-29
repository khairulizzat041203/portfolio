"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, type KeyboardEvent, type MouseEvent } from "react";
import { person, sections } from "@/content";
import { ThemeToggle } from "./ThemeToggle";

/** Page index. Opens from the header or with Ctrl/Cmd + K; number keys jump. */
export function Menu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();

  useEffect(() => {
    function onKey(event: globalThis.KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.ctrlKey || event.metaKey)) return;
      event.preventDefault();
      if (dialog.current?.open) dialog.current.close();
      else dialog.current?.showModal();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function go(id: string) {
    dialog.current?.close();
    router.push(`/#${id}`);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const section = sections[Number(event.key) - 1];
    if (section) {
      event.preventDefault();
      go(section.id);
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const items = [...event.currentTarget.querySelectorAll<HTMLElement>("nav a")];
    const at = items.indexOf(document.activeElement as HTMLElement);
    const step = event.key === "ArrowDown" ? 1 : -1;
    const next = at < 0 ? (step > 0 ? 0 : items.length - 1) : (at + step + items.length) % items.length;
    items[next].focus();
  }

  function onClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) event.currentTarget.close();
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-keyshortcuts="Control+K Meta+K"
        onClick={() => dialog.current?.showModal()}
        className="label line-link py-2"
      >
        Menu
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        onKeyDown={onKeyDown}
        onClick={onClick}
        className="menu m-0 ml-auto h-dvh max-h-none w-full max-w-none bg-surface text-ink backdrop:bg-bg/70 sm:w-[28rem]"
      >
        <div className="flex min-h-full flex-col justify-between gap-10 px-(--gutter) py-5 sm:px-8">
          <div className="flex items-center justify-between">
            <p className="label text-muted">
              <span className="hidden sm:inline">Press a number to jump</span>
            </p>
            <button type="button" onClick={() => dialog.current?.close()} className="label line-link py-2">
              Close
            </button>
          </div>
          <nav aria-label="All sections">
            <ol>
              {sections.map((section, index) => (
                <li key={section.id} className="border-t border-line last:border-b">
                  <a
                    href={`/#${section.id}`}
                    onClick={(event) => {
                      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
                      event.preventDefault();
                      go(section.id);
                    }}
                    className="display group grid grid-cols-[2.5rem_1fr] items-baseline py-3 text-[1.875rem]"
                  >
                    <kbd className="label text-muted group-hover:text-accent">{index + 1}</kbd>
                    <span className="transition-[font-stretch] duration-150 ease-out group-hover:font-stretch-[100%] group-focus-visible:font-stretch-[100%]">
                      {section.label}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="label flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <a href={`mailto:${person.email}`} className="line-link py-1">
              {person.email}
            </a>
            <ThemeToggle className="line-link py-1" />
          </div>
        </div>
      </dialog>
    </>
  );
}
