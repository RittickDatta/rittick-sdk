import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Avatar, AvatarGroup } from "../src/index.js";

describe("Avatar", () => {
  it("provides a name and initials with native ref and scoped appearance", () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Avatar name="Ada Lovelace" ref={ref} size="lg" visualStyle="glassmorphism" />);
    const avatar = screen.getByRole("img", { name: "Ada Lovelace" });
    expect(avatar).toBe(ref.current);
    expect(avatar).toHaveTextContent("AL");
    expect(avatar).toHaveAttribute("data-rittick-avatar", "lg");
    expect(avatar).toHaveAttribute("data-rittick-visual-style", "glassmorphism");
  });

  it("uses a custom fallback and hides decorative avatars from assistive technology", () => {
    render(<Avatar name="Ada Lovelace" fallback="A" decorative />);
    expect(screen.getByText("A").closest("[data-rittick-avatar]")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });

  it("shows a loaded image and restores fallback on failure or source change", () => {
    const { rerender } = render(<Avatar name="Ada Lovelace" src="/ada.png" />);
    const avatar = screen.getByRole("img", { name: "Ada Lovelace" });
    const image = avatar.querySelector("img")!;
    expect(image).toHaveAttribute("alt", "");
    expect(image).toHaveAttribute("data-rittick-avatar-image", "pending");
    fireEvent.load(image);
    expect(image).toHaveAttribute("data-rittick-avatar-image", "loaded");
    fireEvent.error(image);
    expect(image).toHaveAttribute("data-rittick-avatar-image", "pending");
    expect(avatar).toHaveTextContent("AL");
    fireEvent.load(image);
    rerender(<Avatar name="Ada Lovelace" src="/replacement.png" />);
    expect(avatar.querySelector("img")).toHaveAttribute("data-rittick-avatar-image", "pending");
  });
});

describe("AvatarGroup", () => {
  it("preserves order and updates the accessible overflow as max changes", () => {
    const ref = createRef<HTMLDivElement>();
    const members = [
      <Avatar key="ada" name="Ada Lovelace" />,
      <Avatar key="grace" name="Grace Hopper" />,
    ];
    const { rerender } = render(
      <AvatarGroup aria-label="Contributors" max={1} ref={ref}>
        {members}
      </AvatarGroup>,
    );
    expect(screen.getByRole("group", { name: "Contributors" })).toBe(ref.current);
    expect(screen.getByRole("img", { name: "Ada Lovelace" })).toBeVisible();
    expect(screen.getByRole("img", { name: "1 more person" })).toHaveTextContent("+1");
    expect(screen.queryByRole("img", { name: "Grace Hopper" })).not.toBeInTheDocument();
    rerender(<AvatarGroup max={0}>{members}</AvatarGroup>);
    expect(screen.getByRole("img", { name: "2 more people" })).toHaveTextContent("+2");
    rerender(<AvatarGroup>{members}</AvatarGroup>);
    expect(screen.getByRole("img", { name: "Grace Hopper" })).toBeVisible();
    expect(screen.queryByText("+2")).not.toBeInTheDocument();
  });
});
