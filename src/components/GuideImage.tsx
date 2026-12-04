import type { ImgHTMLAttributes } from 'react';
import imageVersions from '../data/guideImageVersions.json';

type ImageVersion = { url: string; useOnCards: boolean; originalAvailable: boolean };
const versions: Record<string, ImageVersion> = imageVersions;

type Props = ImgHTMLAttributes<HTMLImageElement> & { detail?: boolean };

export function GuideImage({ src, detail = false, onError, ...props }: Props) {
  const version = src ? versions[src] : undefined;
  const upgrade = version && (detail || version.useOnCards) ? version : undefined;

  return (
    <img
      {...props}
      src={upgrade?.url ?? src}
      onError={(event) => {
        const image = event.currentTarget;
        if (upgrade?.originalAvailable && src && image.getAttribute('src') === upgrade.url) {
          image.src = src;
          return;
        }
        onError?.(event);
      }}
    />
  );
}
