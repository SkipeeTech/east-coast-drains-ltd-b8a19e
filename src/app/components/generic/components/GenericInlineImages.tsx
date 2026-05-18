import React from "react";

export type InlineImageLabel = {
  imageUrl: string;
  label: string;
  href?: string;
};

/**
 * Renders 1-N inline content images as a responsive row with optional labels.
 */
export function GenericInlineImages({
  images,
  labels,
  className = "",
  centered = false,
}: {
  images?: string[];
  labels?: InlineImageLabel[];
  className?: string;
  centered?: boolean;
}) {
  const items: InlineImageLabel[] =
    labels && labels.length > 0
      ? labels
      : (images ?? []).map((url) => ({ imageUrl: url, label: "" }));

  if (items.length === 0) return null;

  const cols =
    items.length === 1
      ? "grid-cols-1"
      : items.length === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div
      className={`grid gap-6 ${cols} ${centered ? "mx-auto max-w-4xl" : ""} ${className}`}
      role="list"
    >
      {items.slice(0, 6).map((item, i) => (
        <div
          key={`${item.imageUrl}-${item.label}-${i}`}
          role="listitem"
          className={`flex flex-col gap-3 ${centered ? "items-center text-center" : ""}`}
        >
          <div className="w-full overflow-hidden rounded-lg border border-[var(--accent)]/30 bg-[var(--bg)]">
            <img
              src={item.imageUrl}
              alt={item.label || ""}
              className="block aspect-[4/3] h-auto w-full object-cover"
              loading="lazy"
              decoding="async"
            />
          </div>
          {item.label ? (
            item.href ? (
              <a
                href={item.href}
                className="text-base font-semibold text-[var(--accent)] no-underline hover:underline md:text-lg"
              >
                {item.label}
              </a>
            ) : (
              <span className="text-base font-semibold text-[var(--text)] md:text-lg">
                {item.label}
              </span>
            )
          ) : null}
        </div>
      ))}
    </div>
  );
}
