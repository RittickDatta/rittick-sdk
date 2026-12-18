import { useEffect, useId, useImperativeHandle, useRef, useState } from "react";
import type { KeyboardEvent, ReactElement } from "react";
import { useThemeScope } from "../theme/theme-scope.js";
import { Input } from "./input.js";
import type { InputProps } from "./input.js";

export interface ComboboxOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
}

export interface ComboboxProps extends Omit<
  InputProps,
  | "type"
  | "value"
  | "defaultValue"
  | "role"
  | "aria-expanded"
  | "aria-controls"
  | "aria-activedescendant"
  | "aria-autocomplete"
> {
  readonly options: readonly ComboboxOption[];
  readonly value?: string;
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
}

export function Combobox({
  options,
  value,
  defaultValue,
  onValueChange,
  name,
  form,
  disabled,
  readOnly,
  required,
  visualStyle,
  ref,
  onBlur,
  onChange,
  onClick,
  onKeyDown,
  ...inputProps
}: ComboboxProps): ReactElement {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [selection, setSelection] = useState(defaultValue);
  const [query, setQuery] = useState<string | null>(null);
  const [activeValue, setActiveValue] = useState<string>();
  const selected = options.find((option) => option.value === (value ?? selection));
  const open = query !== null && !disabled && !readOnly;
  const matches = options.filter((option) =>
    option.label.toLowerCase().includes((query ?? "").trim().toLowerCase()),
  );
  const enabledOptions = matches.filter((option) => !option.disabled);
  const activeIndex = matches.findIndex(
    (option) => option.value === activeValue && !option.disabled,
  );
  const scope = useThemeScope(visualStyle);

  useImperativeHandle(ref, () => inputRef.current!, []);
  useEffect(() => {
    inputRef.current?.setCustomValidity(required && !selected ? "Choose an option." : "");
  }, [required, selected]);
  useEffect(() => {
    if (open && activeIndex >= 0) {
      inputRef.current?.ownerDocument
        .getElementById(`${listId}-${activeIndex}`)
        ?.scrollIntoView?.({ block: "nearest" });
    }
  }, [activeIndex, listId, open]);

  function close() {
    setQuery(null);
    setActiveValue(undefined);
  }

  function choose(option: ComboboxOption) {
    if (option.disabled) return;
    if (value === undefined) setSelection(option.value);
    onValueChange?.(option.value);
    close();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.nativeEvent.isComposing || disabled || readOnly) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) setQuery("");
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const current = enabledOptions.findIndex((option) => option.value === activeValue);
      const next =
        current === -1
          ? direction === 1
            ? 0
            : enabledOptions.length - 1
          : (current + direction + enabledOptions.length) % enabledOptions.length;
      setActiveValue(enabledOptions[next]?.value);
    } else if (open && event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (open && event.key === "Enter") {
      event.preventDefault();
      const option = matches[activeIndex];
      if (option) choose(option);
    }
  }

  return (
    <div {...scope} data-rittick-combobox="">
      <Input
        {...inputProps}
        {...(visualStyle ? { visualStyle } : {})}
        ref={inputRef}
        form={form}
        type="text"
        role="combobox"
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        value={query ?? selected?.label ?? ""}
        aria-expanded={open}
        aria-autocomplete="list"
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented && !disabled && !readOnly && !open) setQuery("");
        }}
        onChange={(event) => {
          setQuery(event.currentTarget.value);
          setActiveValue(undefined);
          onChange?.(event);
        }}
        onKeyDown={handleKeyDown}
        onBlur={(event) => {
          close();
          onBlur?.(event);
        }}
      />
      {name && selected && (
        <input type="hidden" name={name} form={form} value={selected.value} disabled={disabled} />
      )}
      {open && (
        <div data-rittick-combobox-popup="">
          <ul id={listId} role="listbox" aria-label="Options" data-rittick-combobox-list="">
            {matches.map((option, index) => (
              <li
                key={option.value}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={selected?.value === option.value}
                aria-disabled={option.disabled || undefined}
                data-rittick-combobox-active={index === activeIndex ? "" : undefined}
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => choose(option)}
              >
                {option.label}
              </li>
            ))}
          </ul>
          {matches.length === 0 && <div role="status">No options found</div>}
        </div>
      )}
    </div>
  );
}
