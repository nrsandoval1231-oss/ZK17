'use client';

import { useEffect, useState } from 'react';
import type { MediaAsset } from '@/content/site';

const desktopQuery = '(min-width: 900px) and (hover: hover) and (pointer: fine)';

export default function ResponsiveSeasonVideo({
  video,
  desktopVideo,
}: {
  video: MediaAsset;
  desktopVideo?: MediaAsset;
}) {
  const [desktop, setDesktop] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(desktopQuery);
    const update = () => {
      setDesktop(Boolean(desktopVideo?.src) && query.matches);
      setReady(true);
    };
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [desktopVideo?.src]);

  const selected = desktop && desktopVideo?.src ? desktopVideo : video;
  const source = ready ? selected.src : null;
  const poster = desktop && desktopVideo?.poster ? desktopVideo.poster : video.poster;

  return (
    <video
      key={source ?? 'pending'}
      controls
      playsInline
      preload={source ? 'metadata' : 'none'}
      poster={poster}
      aria-label={video.title}
      src={source ?? undefined}
    >
      {!ready && desktopVideo?.src && <source src={desktopVideo.src} media={desktopQuery} type="video/mp4" />}
      {!ready && video.src && <source src={video.src} type="video/mp4" />}
      Your browser does not support video playback. <a href={source ?? video.src ?? undefined}>Download the video</a>.
    </video>
  );
}
