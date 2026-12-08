type BrandMarkProps = {
  className?: string;
  white?: boolean;
  size?: number;
};

export function BrandMark({ className = '', white = false, size = 64 }: BrandMarkProps) {
  return (
    <img
      src="/brand/inuv-mark-256.png"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={className}
      style={white ? { filter: 'brightness(0) invert(1)' } : undefined}
      loading="lazy"
      decoding="async"
    />
  );
}
