import type { CollectionKey } from "@/lib/content";

/**
 * Line-art icon per vertical, as specified in the brand family rules
 * ("the vertical is shown by a small label and line-art icon").
 */
const paths: Record<CollectionKey, React.ReactNode> = {
  decor: (
    <>
      <path d="M16 40h32M21 40v15M43 40v15M21 49h22" />
      <path d="M27 40c-2.5-3-2.5-8 0-11h10c2.5 3 2.5 8 0 11" />
      <path d="M32 29V13M32 22c-3-.5-5.5-3-6.5-6.5M32 18c3-.5 5.5-3 6.5-6.5M32 25.5c3 0 5.5-2 6.5-4.5" />
    </>
  ),
  kitchen: (
    <>
      <path d="M9 36h46v18H9zM24.5 36v18M39.5 36v18" />
      <path d="M19 43v4M29.5 43v4M44.5 43v4" />
      <path d="M21 7v11M43 7v11M15 24c1.5-8 10.5-8 12 0zM37 24c1.5-8 10.5-8 12 0z" />
    </>
  ),
  mirrors: (
    <>
      <circle cx="32" cy="25" r="15" />
      <path d="M23.5 19.5a10.5 10.5 0 0 1 8.5-5" />
      <path d="M25.5 38.5 20 55M38.5 38.5 44 55M32 40v15" />
    </>
  ),
  sofa: (
    <>
      <path d="M14 35v-9a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v9M32 22v14" />
      <path d="M10 37a4 4 0 0 1 8 0v5h28v-5a4 4 0 0 1 8 0v10H10z" />
      <path d="M18 38h28M14 47v5M50 47v5" />
    </>
  ),
  interiors: (
    <>
      <path d="M32 6v11M25.5 23c1.5-8 11.5-8 13 0z" />
      <path d="M20 38h24M23.5 38v16M40.5 38v16" />
      <path d="M8 30v24M8 43h8v11M56 30v24M56 43h-8v11" />
    </>
  ),
};

export function CollectionIcon({
  name,
  size = 56,
  className,
}: {
  name: CollectionKey;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
