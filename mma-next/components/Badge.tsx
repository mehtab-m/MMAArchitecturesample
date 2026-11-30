import type { CSSProperties } from 'react';

/** The MMA mark: three stacked letters in a black disc. */
export default function Badge({ size = 46, letters = ['M', 'M', 'A'], tone = 'ink' }: { size?: number; letters?: string[]; tone?: 'ink' | 'maroon' }) {
  return (
    <span className={`badge badge--${tone}`} style={{ '--s': `${size}px` } as CSSProperties} aria-hidden="true">
      {letters.map((l, i) => (
        <i key={i}>{l}</i>
      ))}
    </span>
  );
}
