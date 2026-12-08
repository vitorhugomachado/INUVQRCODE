type LogoProps = {
  variant?: 'color' | 'white';
  className?: string;
};

export function Logo({ variant = 'color', className = '' }: LogoProps) {
  const src = variant === 'white' ? '/brand/inuv-logo-white.png' : '/brand/inuv-logo.png';

  return (
    <img
      src={src}
      alt="INUV Internet"
      width={520}
      height={97}
      className={className}
      decoding="async"
      fetchPriority="high"
    />
  );
}
