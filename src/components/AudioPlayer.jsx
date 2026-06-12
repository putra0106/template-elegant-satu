import { useEffect, useRef, useState } from "react";

export default function AudioPlayer(play) {
  const audioRef = useRef;
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Ganti dengan path file mp3 kamu di folder public
    audioRef.current = new Audio("/wedding.mp3");
    audioRef.current.loop = true; // Musik otomatis mengulang jika hab  is

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      if (play) {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch((err) => console.log("Autoplay dilarang browser:", err));
      } else {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    }
  }, [play]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  if (!play) return null; // Sembunyikan tombol sebelum undangan dibuka

  return (
    <button
      onClick={togglePlay}
      className="fixed bottom-6 right-6 z-40 w-11 h-11 bg-white/80 backdrop-blur-md border border-gray-200 rounded-full flex items-center justify-center shadow-md text-[#C5A880] hover:bg-white transition-all duration-300"
      aria-label="Toggle Music">
      {isPlaying ? (
        // Ikon Musik Berputar (Efek Vinyl)
        <svg
          className="w-5 h-5 animate-spin"
          style={{ animationDuration: "4s" }}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 9l10.5-3m0 0v11.25m0-11.25L9 12M9 12v9.25m0-9.25L3 14.25M3 14.25V21"
          />
        </svg>
      ) : (
        // Ikon Musik Mute / Berhenti
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6L4.5 9H1.5v6h3l4.5 3.75V5.25z"
          />
        </svg>
      )}
    </button>
  );
}
