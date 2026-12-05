import './Audio.css';
import React, { useRef, useState } from 'react';

export default function AudioPlay() {
  const audio = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleClick = async () => {
    if (!audio.current) {
      audio.current = new Audio(`${import.meta.env.BASE_URL}/Damiano David - The First Time.mp3`);
      audio.current.addEventListener('ended', () => {
        setIsPlaying(false);
      });
    }

    if (isPlaying) {
      audio.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error('Ошибка воспроизведения:', error);
      }
    }
  };

  return (
    <div className="plastinca">
      <button className="audio-button" onClick={handleClick} type="button">
        {isPlaying ? (
          <svg width="32" height="32" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="4" width="4" height="16" fill="#111111" />
            <rect x="14" y="4" width="4" height="16" fill="#111111" />
          </svg>
        ) : (
          <svg width="32" height="32" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 4.5L19 12L7 19.5V4.5Z" fill="#111111" />
          </svg>
        )}
      </button>
    </div>
  );
}