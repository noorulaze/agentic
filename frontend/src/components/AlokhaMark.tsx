interface AlokhaMarkProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  showTagline?: boolean;
}

const ICON_SIZES = {
  sm: 24,
  md: 36,
  lg: 48,
} as const;

/**
 * Geometric brand mark for ALOKHA AI.
 * Renders a crisp architectural prism emblem representing unified intelligence across devices.
 */
export function AlokhaMark({
  size = 'md',
  showWordmark = false,
  showTagline = false,
}: AlokhaMarkProps) {
  const px = ICON_SIZES[size];

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div
        className="flex items-center justify-center rounded-xl shrink-0"
        style={{
          width: size === 'sm' ? 30 : size === 'md' ? 48 : 64,
          height: size === 'sm' ? 30 : size === 'md' ? 48 : 64,
          background: 'var(--color-accent-subtle)',
          border: '1px solid color-mix(in srgb, var(--color-accent) 22%, transparent)',
          color: 'var(--color-accent)',
        }}
      >
        <svg
          width={px * 0.72}
          height={px * 0.72}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 3L28 26H22.2L16 14.1L9.8 26H4L16 3Z"
            fill="currentColor"
          />
          <path
            d="M12.2 21.5H19.8L21.5 24.8H10.5L12.2 21.5Z"
            fill="currentColor"
            fillOpacity="0.55"
          />
        </svg>
      </div>

      {(showWordmark || showTagline) && (
        <div className="flex flex-col text-left leading-tight">
          {showWordmark && (
            <div className="flex items-center gap-1.5">
              <span
                className={size === 'sm' ? 'text-sm font-semibold tracking-wider' : 'text-lg font-bold tracking-wider'}
                style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)' }}
              >
                ALOKHA
              </span>
              <span
                className="text-[10px] font-semibold uppercase tracking-widest px-1.5 py-0.5 rounded"
                style={{
                  background: 'var(--color-accent-subtle)',
                  color: 'var(--color-accent)',
                }}
              >
                AI
              </span>
            </div>
          )}
          {showTagline && (
            <span
              className="text-xs mt-0.5"
              style={{ color: 'var(--color-text-secondary)' }}
            >
              One Intelligence. Every Device.
            </span>
          )}
        </div>
      )}
    </div>
  );
}
