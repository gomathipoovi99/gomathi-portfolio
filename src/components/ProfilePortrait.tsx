import { User } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface ProfilePortraitProps {
  size?: 'hero' | 'about';
}

export function ProfilePortrait({ size = 'hero' }: ProfilePortraitProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const containerDimensions =
    size === 'hero'
      ? 'w-full max-w-[360px] sm:max-w-[400px] lg:max-w-[420px]'
      : 'w-full max-w-[300px] sm:max-w-[340px]';

  return (
    <div className={`relative mx-auto ${containerDimensions}`}>
      {/* Ambient subtle futuristic cyan/blue glow behind frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-blue-500/15 to-cyan-400/20 blur-2xl dark:from-cyan-400/20 dark:via-blue-500/15 dark:to-cyan-300/20"
      />

      {/* Outer glass bezel */}
      <div className="relative rounded-2xl border border-slate-200/90 bg-white/80 p-3 shadow-lg backdrop-blur-md dark:border-cyan-400/30 dark:bg-[#0D182B]/85 dark:shadow-[0_0_35px_rgba(6,182,212,0.14)]">
        {/* Precision geometric corner brackets */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 left-2 h-4 w-4 border-t-2 border-l-2 border-cyan-600/70 rounded-tl-sm dark:border-cyan-400/80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-2 h-4 w-4 border-t-2 border-r-2 border-cyan-600/70 rounded-tr-sm dark:border-cyan-400/80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-blue-600/70 rounded-bl-sm dark:border-blue-400/80"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2 h-4 w-4 border-b-2 border-r-2 border-blue-600/70 rounded-br-sm dark:border-blue-400/80"
        />

        {/* Inner portrait canvas preserving original photo proportions and studio backdrop */}
        <div className="overflow-hidden rounded-xl bg-white ring-1 ring-slate-200/80 dark:ring-cyan-500/20">
          {!imgFailed ? (
            <img
              src={PROFILE.photoUrl}
              alt={`Portrait photograph of ${PROFILE.name}, ${PROFILE.title}`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="block h-auto w-full aspect-[10/10] object-cover object-top"
            />
          ) : (
            <div className="flex aspect-square w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 to-cyan-50 text-slate-500 dark:from-[#0E1726] dark:to-[#132238] dark:text-cyan-300">
              <User className="h-16 w-16 opacity-70" aria-hidden="true" />
              <span className="font-display text-sm font-semibold">
                {PROFILE.name}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
