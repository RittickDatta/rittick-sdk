import { useEffect, useImperativeHandle, useRef, useState } from "react";
import type { ReactElement } from "react";
import { Button } from "./button.js";
import { Input } from "./input.js";
import type { InputProps } from "./input.js";

export interface TagInputProps extends Omit<InputProps, "type" | "value" | "defaultValue"> {
  readonly tags?: readonly string[];
  readonly defaultTags?: readonly string[];
  readonly onTagsChange?: (tags: readonly string[]) => void;
}

export function TagInput({
  tags,
  defaultTags = [],
  onTagsChange,
  ref,
  name,
  form,
  disabled,
  readOnly,
  required,
  visualStyle,
  onChange,
  onKeyDown,
  ...inputProps
}: TagInputProps): ReactElement {
  const [stored, setStored] = useState(defaultTags);
  const [draft, setDraft] = useState("");
  const current = [...new Set(tags ?? stored)];
  const inputRef = useRef<HTMLInputElement>(null);
  const appearance = visualStyle ? { visualStyle } : {};

  useImperativeHandle(ref, () => inputRef.current!, []);
  useEffect(() => {
    inputRef.current?.setCustomValidity(required && current.length === 0 ? "Add a tag." : "");
  }, [current.length, required]);

  function update(next: readonly string[]) {
    if (tags === undefined) setStored(next);
    onTagsChange?.(next);
  }

  return (
    <div data-rittick-tag-input="">
      <Input
        {...inputProps}
        {...appearance}
        ref={inputRef}
        form={form}
        type="text"
        disabled={disabled}
        readOnly={readOnly}
        aria-required={required || undefined}
        value={draft}
        onChange={(event) => {
          setDraft(event.currentTarget.value);
          onChange?.(event);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (event.defaultPrevented || event.nativeEvent.isComposing || disabled || readOnly)
            return;
          if (event.key === "Enter" && draft.trim()) {
            event.preventDefault();
            const tag = draft.trim();
            if (!current.includes(tag)) update([...current, tag]);
            setDraft("");
          } else if (event.key === "Backspace" && draft === "" && current.length > 0) {
            event.preventDefault();
            update(current.slice(0, -1));
          }
        }}
      />
      {current.length > 0 && (
        <ul data-rittick-tag-list="" aria-label="Tags">
          {current.map((tag) => (
            <li key={tag} data-rittick-tag="">
              {tag}
              <Button
                {...appearance}
                type="button"
                size="sm"
                variant="outline"
                aria-label={`Remove ${tag}`}
                disabled={disabled || readOnly}
                onClick={() => {
                  update(current.filter((entry) => entry !== tag));
                  inputRef.current?.focus();
                }}
              >
                ×
              </Button>
              {name && (
                <input type="hidden" name={name} form={form} value={tag} disabled={disabled} />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
