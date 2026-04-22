"use client";

import {
  Children,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ChangeEvent,
  type KeyboardEvent,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../lib/cn";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;

type ParsedOption = {
  value: string;
  label: string;
  disabled: boolean;
};

function getOptionLabel(content: ReactNode): string {
  if (typeof content === "string" || typeof content === "number") {
    return String(content);
  }

  if (Array.isArray(content)) {
    return content.map(getOptionLabel).join("").trim();
  }

  return "";
}

function parseOptions(children: ReactNode): ParsedOption[] {
  const options: ParsedOption[] = [];

  Children.forEach(children, (child) => {
    if (
      !isValidElement<{
        value?: string | number;
        disabled?: boolean;
        children?: ReactNode;
      }>(child) ||
      child.type !== "option"
    ) {
      return;
    }

    const value =
      child.props.value != null
        ? String(child.props.value)
        : getOptionLabel(child.props.children);

    options.push({
      value,
      label: getOptionLabel(child.props.children) || value,
      disabled: Boolean(child.props.disabled),
    });
  });

  return options;
}

function getFallbackValue(options: ParsedOption[]) {
  return options.find((option) => !option.disabled)?.value ?? "";
}

function resolveValue(
  options: ParsedOption[],
  value?: string | number | readonly string[],
  defaultValue?: string | number | readonly string[],
) {
  if (value != null) {
    const nextValue = String(value);

    if (options.some((option) => option.value === nextValue)) {
      return nextValue;
    }
  }

  if (defaultValue != null) {
    const nextValue = String(defaultValue);

    if (options.some((option) => option.value === nextValue)) {
      return nextValue;
    }
  }

  return getFallbackValue(options);
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className={cn(
        "h-4 w-4 transition-transform duration-200",
        open && "rotate-180",
      )}
    >
      <path
        d="M5 7.5 10 12.5 15 7.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Select({
  autoFocus,
  children,
  className,
  defaultValue,
  disabled,
  form,
  id,
  multiple,
  name,
  onChange,
  required,
  size,
  value,
  ...props
}: SelectProps) {
  const options = parseOptions(children);
  const optionSignature = options
    .map((option) => `${option.value}:${option.label}:${option.disabled ? "1" : "0"}`)
    .join("|");
  const isControlled = value != null;
  const [internalValue, setInternalValue] = useState(() =>
    resolveValue(options, undefined, defaultValue),
  );
  const selectedValue = isControlled
    ? resolveValue(options, value, defaultValue)
    : internalValue;
  const selectedOption =
    options.find((option) => option.value === selectedValue) ?? options[0];
  const selectedIndex = options.findIndex(
    (option) => option.value === selectedOption?.value,
  );
  const triggerId = id ?? useId();
  const listboxId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hiddenSelectRef = useRef<HTMLSelectElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<CSSProperties>({
    left: 0,
    top: 0,
    width: 0,
    maxHeight: 280,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isControlled) {
      setInternalValue(resolveValue(options, undefined, defaultValue));
    }
  }, [defaultValue, isControlled, optionSignature]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const updateMenuPosition = () => {
      const trigger = triggerRef.current;

      if (!trigger) {
        return;
      }

      const rect = trigger.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;
      const gap = 10;
      const estimatedHeight = Math.min(320, Math.max(176, options.length * 48 + 16));
      const spaceBelow = viewportHeight - rect.bottom - gap;
      const spaceAbove = rect.top - gap;
      const placeAbove = spaceBelow < 220 && spaceAbove > spaceBelow;
      const maxHeight = Math.max(
        160,
        Math.min(320, placeAbove ? spaceAbove - 8 : spaceBelow - 8),
      );
      const width = Math.min(rect.width, viewportWidth - 24);
      const left = Math.min(
        Math.max(12, rect.left),
        viewportWidth - width - 12,
      );
      const top = placeAbove
        ? Math.max(gap, rect.top - Math.min(estimatedHeight, maxHeight) - 8)
        : Math.max(gap, rect.bottom + 8);

      setMenuStyle({
        left,
        top,
        width,
        maxHeight,
      });
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      if (
        triggerRef.current?.contains(target) ||
        listRef.current?.contains(target)
      ) {
        return;
      }

      setOpen(false);
    };

    const handleDocumentKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") {
        return;
      }

      setOpen(false);
      triggerRef.current?.focus();
    };

    updateMenuPosition();
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleDocumentKeyDown);
    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, true);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleDocumentKeyDown);
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition, true);
    };
  }, [open, options.length]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const targetIndex = selectedIndex >= 0 ? selectedIndex : 0;
    optionRefs.current[targetIndex]?.focus();
  }, [open, selectedIndex]);

  const handleNativeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    if (!isControlled) {
      setInternalValue(event.target.value);
    }

    onChange?.(event);
  };

  const commitValue = (nextValue: string) => {
    const target = hiddenSelectRef.current;

    if (target) {
      target.value = nextValue;
      target.dispatchEvent(new Event("change", { bubbles: true }));
    } else if (!isControlled) {
      setInternalValue(nextValue);
    }

    setOpen(false);
    triggerRef.current?.focus();
  };

  const moveFocus = (currentIndex: number, direction: 1 | -1) => {
    if (!options.length) {
      return;
    }

    let nextIndex = currentIndex;

    do {
      nextIndex = (nextIndex + direction + options.length) % options.length;
    } while (options[nextIndex]?.disabled && nextIndex !== currentIndex);

    optionRefs.current[nextIndex]?.focus();
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) {
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen((currentOpen) => !currentOpen);
    }
  };

  const fallbackClasses =
    "h-12 w-full rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-0)] px-4 text-sm text-[var(--text-main)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)] appearance-none";
  const nativeValueProps = isControlled
    ? { value }
    : { defaultValue };
  const hiddenSelectValueProps = isControlled
    ? { value: selectedValue }
    : { defaultValue };

  if (multiple || (size != null && size > 1)) {
    return (
      <select
        className={cn(fallbackClasses, className)}
        disabled={disabled}
        form={form}
        id={id}
        multiple={multiple}
        name={name}
        onChange={onChange}
        required={required}
        size={size}
        {...nativeValueProps}
        {...props}
      >
        {children}
      </select>
    );
  }

  return (
    <div className="relative">
      <select
        ref={hiddenSelectRef}
        className="sr-only"
        disabled={disabled}
        form={form}
        name={name}
        onChange={handleNativeChange}
        required={required}
        tabIndex={-1}
        {...hiddenSelectValueProps}
        {...props}
      >
        {children}
      </select>

      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        className={cn(
          "flex h-12 w-full items-center justify-between gap-3 rounded-2xl border border-[var(--border-soft)] bg-[var(--surface-0)] px-4 text-left text-sm text-[var(--text-main)] shadow-[0_12px_28px_rgba(15,23,42,0.05)] outline-none transition",
          "hover:border-[var(--secondary-hover-border)] hover:bg-[var(--surface-1)]",
          "focus-visible:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)]",
          "disabled:cursor-not-allowed disabled:opacity-60",
          className,
        )}
        aria-controls={listboxId}
        aria-expanded={open}
        aria-haspopup="listbox"
        autoFocus={autoFocus}
        disabled={disabled}
        onClick={() => setOpen((currentOpen) => !currentOpen)}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className="min-w-0 flex-1 truncate">
          {selectedOption?.label ?? "Selecione uma opcao"}
        </span>

        <span
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-1)] text-[var(--text-muted)] transition",
            open && "bg-[var(--accent-soft)] text-[var(--accent-strong)]",
          )}
        >
          <ChevronIcon open={open} />
        </span>
      </button>

      {mounted && open && !disabled
        ? createPortal(
            <div
              ref={listRef}
              id={listboxId}
              role="listbox"
              aria-labelledby={triggerId}
              className="fixed z-[120] overflow-hidden rounded-[26px] border border-[var(--border-soft)] bg-[var(--surface-0)] p-2 shadow-[0_28px_80px_rgba(15,23,42,0.18)]"
              style={menuStyle}
            >
              <div
                className="overflow-y-auto"
                style={{ maxHeight: menuStyle.maxHeight }}
              >
                {options.map((option, index) => {
                  const isSelected = option.value === selectedValue;

                  return (
                    <button
                      key={`${option.value}-${index}`}
                      ref={(element) => {
                        optionRefs.current[index] = element;
                      }}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 rounded-[18px] px-3 py-3 text-left text-sm text-[var(--text-main)] outline-none transition",
                        option.disabled
                          ? "cursor-not-allowed opacity-45"
                          : "hover:bg-[var(--surface-1)] focus-visible:bg-[var(--surface-1)]",
                        isSelected &&
                          "bg-[var(--accent-soft)] text-[var(--accent-strong)] shadow-[inset_0_0_0_1px_rgba(37,99,235,0.12)]",
                      )}
                      disabled={option.disabled}
                      onClick={() => commitValue(option.value)}
                      onKeyDown={(event) => {
                        if (event.key === "ArrowDown") {
                          event.preventDefault();
                          moveFocus(index, 1);
                          return;
                        }

                        if (event.key === "ArrowUp") {
                          event.preventDefault();
                          moveFocus(index, -1);
                          return;
                        }

                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          commitValue(option.value);
                          return;
                        }

                        if (event.key === "Tab") {
                          setOpen(false);
                          return;
                        }

                        if (event.key === "Escape") {
                          event.preventDefault();
                          setOpen(false);
                          triggerRef.current?.focus();
                        }
                      }}
                    >
                      <span className="truncate">{option.label}</span>

                      <span
                        className={cn(
                          "h-2.5 w-2.5 shrink-0 rounded-full bg-transparent transition",
                          isSelected && "bg-[var(--accent)]",
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
