'use client';

import { useEffect, useRef, useState } from 'react';

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const progressRef = useRef<HTMLInputElement>(null);
  const timeTextRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const formatTime = (sec: number) => {
    if (isNaN(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60)
      .toString()
      .padStart(2, '0');
    return `${m}:${s}`;
  };

  useEffect(() => {
    const audio = audioRef.current;
    const progress = progressRef.current;
    const timeText = timeTextRef.current;

    if (!audio || !progress || !timeText) return;

    const handleLoadedMetadata = () => {
      if (audio.duration) {
        progress.max = Math.floor(audio.duration).toString();
        timeText.textContent = `0:00 / ${formatTime(audio.duration)}`;
      }
    };

    const handleTimeUpdate = () => {
      progress.value = Math.floor(audio.currentTime).toString();
      timeText.textContent = `${formatTime(audio.currentTime)} / ${formatTime(
        audio.duration
      )}`;
    };

    const handleEnded = () => {
      setIsPlaying(false);
      progress.value = '0';
      timeText.textContent = `0:00 / ${formatTime(audio.duration)}`;
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const handlePlayToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play();
      setIsPlaying(true);
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Number(e.target.value);
  };

  return (
    <div className="ms-music-player">
      <button
        className="ms-play-btn"
        onClick={handlePlayToggle}
        aria-label="재생/일시정지"
        type="button"
      >
        <span className="ms-play-icon">{isPlaying ? '⏸' : '▶'}</span>
      </button>

      <div className="ms-track-info">
        <div className="ms-title">나의 하루가 피어나다</div>
        <div className="ms-subtitle">MovieSam Theme</div>
        <input
          type="range"
          ref={progressRef}
          id="ms-progress"
          min="0"
          value="0"
          step="1"
          onChange={handleProgressChange}
        />
      </div>

      <div className="ms-time" ref={timeTextRef}>
        0:00 / 0:00
      </div>

      <audio
        ref={audioRef}
        id="ms-audio"
        src="/myday-blooming.mp3"
        preload="metadata"
      />
    </div>
  );
}

