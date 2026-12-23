'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';

import type { StoreOption } from '@/lib/careers/types';

/**
 * Branded replacement for the native <select> of stores.
 *
 * Why custom: a native select's open list is drawn by the OS (blue macOS
 * highlight, system font) and cannot be styled, so it never matched the site.
 * This follows the WAI-ARIA "select-only combobox + listbox" pattern, with a
 * search box because ~97 stores is a long list to scroll on a phone.
 *
 * Keyboard: Enter / Space / ArrowDown open; in the list, ArrowUp/Down move,
 * Home/End jump, Enter picks, Escape closes, Tab closes and moves on.
 */

// Numeric-aware, so "Quick Track 2" sorts before "Quick Track 10".
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

function placeLabel(store: StoreOption): string {
  return [store.city, store.state].filter(Boolean).join(', ');
}

interface Props {
  /** Shared with the <label htmlFor>, so clicking the label opens the picker. */
  id: string;
  name: string;
  stores: StoreOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
  /** Offered at the top of the list when the field is optional. */
  allowNone?: boolean;
}

export default function StorePicker({
  id,
  name,
  stores,
  value,
  onChange,
  placeholder,
  required = false,
  allowNone = false,
}: Props) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const sorted = useMemo(
    () => [...stores].sort((a, b) => collator.compare(a.name, b.name)),
    [stores],
  );

  const options = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matches = q
      ? sorted.filter((s) =>
          `${s.name} ${placeLabel(s)} ${s.address}`.toLowerCase().includes(q),
        )
      : sorted;
    const rows = matches.map((s) => ({ value: String(s.id), store: s as StoreOption | null }));
    return allowNone && !q ? [{ value: '', store: null }, ...rows] : rows;
  }, [sorted, query, allowNone]);

  const selected = stores.find((s) => String(s.id) === value) ?? null;
  const optionId = (index: number) => `${listId}-opt-${index}`;

  const openList = () => {
    setQuery('');
    const index = options.findIndex((o) => o.value === value);
    setActive(index >= 0 ? index : 0);
    setOpen(true);
  };

  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  };

  const pick = (next: string) => {
    onChange(next);
    close();
  };

  // Focus the search box on open; keep the active row scrolled into view.
  useEffect(() => {
    if (open) searchRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`#${CSS.escape(optionId(active))}`)
      ?.scrollIntoView({ block: 'nearest' });
    // optionId is derived from listId, which is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, open]);

  // Close on a click outside the component.
  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  const onTriggerKey = (event: React.KeyboardEvent) => {
    if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault();
      openList();
    }
  };

  const onSearchKey = (event: React.KeyboardEvent) => {
    const last = options.length - 1;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActive((i) => Math.min(i + 1, last));
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActive((i) => Math.max(i - 1, 0));
        break;
      case 'Home':
        event.preventDefault();
        setActive(0);
        break;
      case 'End':
        event.preventDefault();
        setActive(Math.max(last, 0));
        break;
      case 'Enter':
        event.preventDefault();
        if (options[active]) pick(options[active].value);
        break;
      case 'Escape':
        event.preventDefault();
        close();
        break;
      case 'Tab':
        close(false);
        break;
    }
  };

  return (
    <div ref={rootRef} className="relative">
      {/* Keeps the field in the form's data, like the select it replaces. */}
      <input type="hidden" name={name} value={value} />

      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => (open ? close(false) : openList())}
        onKeyDown={onTriggerKey}
        className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-md border bg-white py-3 pl-4 pr-4 text-left transition-[border-color,box-shadow] hover:border-[#CBD5E0] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/25 ${
          open ? 'border-[#FF6B35] ring-2 ring-[#FF6B35]/25' : 'border-[#E2E8F0] focus:border-[#FF6B35]'
        }`}
      >
        <span className={`truncate ${selected ? 'text-[#1A1A1A]' : 'text-[#4A5568]'}`}>
          {selected ? (
            <>
              {selected.name}
              {placeLabel(selected) && (
                <span className="text-[#4A5568]"> — {placeLabel(selected)}</span>
              )}
            </>
          ) : (
            placeholder
          )}
          {/* aria-required is not valid on a button, so say it in words. */}
          {required && <span className="sr-only">, required</span>}
        </span>
        <ChevronDown
          size={20}
          aria-hidden
          className={`shrink-0 text-[#4A5568] transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-md border border-[#E2E8F0] bg-white shadow-[0_12px_28px_rgba(26,26,26,0.12)]">
          <div className="relative border-b border-[#E2E8F0] p-2">
            <Search
              size={16}
              aria-hidden
              className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[#4A5568]"
            />
            <input
              ref={searchRef}
              type="text"
              role="combobox"
              aria-label="Search stores"
              aria-expanded="true"
              aria-controls={listId}
              aria-autocomplete="list"
              aria-activedescendant={options[active] ? optionId(active) : undefined}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onSearchKey}
              placeholder="Search by store, city or state"
              autoComplete="off"
              className="w-full rounded-md border border-[#E2E8F0] bg-[#FAFAF5] py-2.5 pl-9 pr-3 text-sm text-[#1A1A1A] placeholder:text-[#4A5568] focus:border-[#FF6B35] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]/25"
            />
          </div>

          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label="Stores"
            className="max-h-72 overflow-y-auto py-1"
          >
            {options.length === 0 && (
              <li className="px-4 py-3 text-sm text-[#4A5568]">No stores match “{query}”.</li>
            )}
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isActive = index === active;
              return (
                <li
                  key={option.value || 'none'}
                  id={optionId(index)}
                  role="option"
                  aria-selected={isSelected}
                  // mousedown, not click: keeps focus in the search box until picked.
                  onMouseDown={(e) => {
                    e.preventDefault();
                    pick(option.value);
                  }}
                  onMouseMove={() => setActive(index)}
                  className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 ${
                    isActive ? 'bg-[#FFF1EA]' : ''
                  }`}
                >
                  <span className="min-w-0">
                    {option.store ? (
                      <>
                        <span
                          className={`block truncate text-[15px] ${
                            isSelected ? 'font-semibold text-[#1A1A1A]' : 'text-[#1A1A1A]'
                          }`}
                        >
                          {option.store.name}
                        </span>
                        {placeLabel(option.store) && (
                          <span className="block truncate text-xs text-[#4A5568]">
                            {placeLabel(option.store)}
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="block text-[15px] text-[#4A5568]">Any / not sure yet</span>
                    )}
                  </span>
                  {isSelected && <Check size={18} aria-hidden className="shrink-0 text-[#E55A2B]" />}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
