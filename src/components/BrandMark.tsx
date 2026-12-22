import { useState } from 'react';

interface BrandMarkProps {
  /** Logo image path. Defaults to /logo.png. */
  src?: string;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASSES: Record<NonNullable<BrandMarkProps['size']>, string> = {
  sm: 'h-10 w-auto',
  md: 'h-12 w-auto',
  lg: 'h-14 w-auto',
};

export function BrandMark({ src = '/logo.png', size = 'md' }: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return null;
  }

  return (
    <img
      src={src}
      alt="My Chhota School Logo"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${SIZE_CLASSES[size]} shrink-0 object-contain`}
    />
  );
}
