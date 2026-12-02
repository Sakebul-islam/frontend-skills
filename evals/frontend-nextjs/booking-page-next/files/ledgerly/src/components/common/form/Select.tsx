"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import ChevronDownIcon from "@/icons/ChevronDownIcon";

export type SelectOption = { value: string; label: string; disabled?: boolean };

type Props = {
  id: string;
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  invalid?: boolean;
  describedBy?: string;
  disabled?: boolean;
  /** adds a hidden input so the value also submits with a plain form */
  name?: string;
};

/**
 * Custom dropdown (house rule: never a bare native <select>), WAI-ARIA "select-only combobox":
 * focus stays on the trigger; the active option is announced via aria-activedescendant.
 * Keys: ↓/↑/Enter/Space open · ↑/↓ Home End PageUp PageDown move · type-ahead ·
 * Enter/Space/Tab choose · Esc closes. Closes on outside click; one open at a time follows from blur.
 * Styles: sass/components/_form.scss (.select-box). Use with react-hook-form's Controller.
 */
const Select = ({ id, label, options, value, onChange, onBlur, placeholder = "Choose…", invalid, describedBy, disabled, name }: Props) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const boxRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef<{ text: string; timer?: number }>({ text: "" });

  const labelId = `${id}-label`;
  const listId = `${id}-list`;
  const selectedIndex = options.findIndex((o) => o.value === value);
  const selected = selectedIndex >= 0 ? options[selectedIndex] : undefined;
  const enabledIdx = options.flatMap((o, i) => (o.disabled ? [] : [i]));

  const openList = () => {
    if (disabled) return;
    setOpen(true);
    setActive(selected && !selected.disabled ? selectedIndex : (enabledIdx[0] ?? -1));
  };
  const close = () => {
    setOpen(false);
    setActive(-1);
  };
  const choose = (i: number) => {
    const option = options[i];
    if (!option || option.disabled) return;
    if (option.value !== value) onChange(option.value);
    close();
  };
  const move = (step: number) => {
    if (!enabledIdx.length) return;
    const pos = enabledIdx.indexOf(active);
    const next = Math.min(Math.max((pos < 0 ? -1 : pos) + step, 0), enabledIdx.length - 1);
    setActive(enabledIdx[next]);
  };
  const typeAhead = (char: string) => {
    window.clearTimeout(typed.current.timer);
    typed.current.text += char.toLowerCase();
    typed.current.timer = window.setTimeout(() => (typed.current.text = ""), 600);
    const match = enabledIdx.find((i) => options[i].label.toLowerCase().startsWith(typed.current.text));
    if (match !== undefined) setActive(match);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { key } = event;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(key)) {
        event.preventDefault();
        openList();
      } else if (key.length === 1 && /\S/.test(key)) {
        openList();
        typeAhead(key);
      }
      return;
    }
    const actions: Record<string, () => void> = {
      ArrowDown: () => move(1),
      ArrowUp: () => (event.altKey ? choose(active) : move(-1)),
      PageDown: () => move(10),
      PageUp: () => move(-10),
      Home: () => setActive(enabledIdx[0] ?? -1),
      End: () => setActive(enabledIdx.at(-1) ?? -1),
      Enter: () => choose(active),
      " ": () => choose(active),
      Escape: () => close(),
    };
    if (actions[key]) {
      event.preventDefault();
      actions[key]();
    } else if (key === "Tab") {
      choose(active);
    } else if (key.length === 1) {
      typeAhead(key);
    }
  };

  // keep the active option visible inside the list (never scrolls the page)
  useEffect(() => {
    if (!open || active < 0) return;
    const list = listRef.current;
    const li = list?.querySelector<HTMLElement>(`[data-index="${active}"]`);
    if (!list || !li) return;
    if (li.offsetTop < list.scrollTop) list.scrollTop = li.offsetTop;
    else if (li.offsetTop + li.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = li.offsetTop + li.offsetHeight - list.clientHeight;
  }, [open, active]);

  // close on outside pointer
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!boxRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setActive(-1);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  return (
    <>
      <label
        id={labelId}
        className="form-label"
        onClick={(event) => {
          event.preventDefault();
          triggerRef.current?.focus();
        }}
      >
        {label}
      </label>
      <div ref={boxRef} className={`select-box${open ? " is-open" : ""}${invalid ? " is-invalid" : ""}`}>
        {name && <input type="hidden" name={name} value={value} />}
        <button
          ref={triggerRef}
          type="button"
          id={id}
          className="select-trigger"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-labelledby={labelId}
          aria-activedescendant={open && active >= 0 ? `${id}-opt-${active}` : undefined}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          disabled={disabled}
          onClick={() => (open ? close() : openList())}
          onKeyDown={onKeyDown}
          onBlur={() => {
            if (open) close();
            onBlur?.();
          }}
        >
          <span className={`select-value${selected ? "" : " is-placeholder"}`}>{selected?.label ?? placeholder}</span>
          <ChevronDownIcon size={16} className="select-chevron" />
        </button>
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          className="select-list"
          aria-labelledby={labelId}
          hidden={!open}
          onMouseDown={(event) => event.preventDefault()}
        >
          {options.map((option, i) => (
            <li
              key={option.value}
              id={`${id}-opt-${i}`}
              role="option"
              data-index={i}
              className={`select-option${i === active ? " is-active" : ""}`}
              aria-selected={option.value === value}
              aria-disabled={option.disabled || undefined}
              onClick={() => choose(i)}
              onMouseMove={() => {
                if (!option.disabled && i !== active) setActive(i);
              }}
            >
              {option.label}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Select;
