import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { AspectRatio, Image } from "../src/index.js";

describe("AspectRatio", () => {
  it("forwards native props, children, and ref with the requested ratio", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <AspectRatio ratio={16 / 9} ref={ref} data-testid="frame" style={{ maxWidth: 400 }}>
        <span>Media</span>
      </AspectRatio>,
    );
    const frame = screen.getByTestId("frame");
    expect(frame).toBe(ref.current);
    expect(frame).toContainElement(screen.getByText("Media"));
    expect(frame.style.getPropertyValue("--rittick-aspect-ratio")).toBe(String(16 / 9));
    expect(frame.style.maxWidth).toBe("400px");
  });

  it.each([undefined, 0, -1, Infinity, NaN])("uses a square for ratio %s", (ratio) => {
    render(<AspectRatio {...(ratio === undefined ? {} : { ratio })} data-testid="frame" />);
    expect(screen.getByTestId("frame").style.getPropertyValue("--rittick-aspect-ratio")).toBe("1");
  });
});

describe("Image", () => {
  it("forwards responsive sources, dimensions, loading and ref to the native image", () => {
    const ref = createRef<HTMLImageElement>();
    render(
      <Image
        alt="Mountain lake"
        src="/lake.jpg"
        srcSet="/lake-sm.jpg 400w, /lake.jpg 800w"
        sizes="(max-width: 400px) 100vw, 400px"
        width={800}
        height={450}
        loading="lazy"
        decoding="async"
        fit="contain"
        ref={ref}
      />,
    );
    const image = screen.getByRole("img", { name: "Mountain lake" });
    expect(image).toBe(ref.current);
    expect(image).toHaveAttribute("src", "/lake.jpg");
    expect(image).toHaveAttribute("srcset", "/lake-sm.jpg 400w, /lake.jpg 800w");
    expect(image).toHaveAttribute("sizes", "(max-width: 400px) 100vw, 400px");
    expect(image).toHaveAttribute("width", "800");
    expect(image).toHaveAttribute("height", "450");
    expect(image).toHaveAttribute("loading", "lazy");
    expect(image).toHaveAttribute("decoding", "async");
    expect(image).toHaveAttribute("data-rittick-image-fit", "contain");
  });

  it("supports decorative images and renders deterministic ratio markup on the server", () => {
    render(<Image alt="" src="/decorative.jpg" />);
    expect(screen.queryByRole("img")).toBeNull();
    const html = renderToString(
      <AspectRatio ratio={2}>
        <Image alt="" src="/decorative.jpg" loading="lazy" />
      </AspectRatio>,
    );
    expect(html).toContain("--rittick-aspect-ratio:2");
    expect(html).toContain('alt=""');
    expect(html).toContain('loading="lazy"');
  });
});
