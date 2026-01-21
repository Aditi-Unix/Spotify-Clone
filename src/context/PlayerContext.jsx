import { createContext, useEffect, useRef, useState } from "react";
import { songsData } from "../assets/assets";

export const PlayerContext = createContext();

const PlayerContextProvider = ({ children }) => {
  /* 🔗 REFS */
  const audioRef = useRef(null);
  const seekBg = useRef(null);
  const seekBar = useRef(null);

  /* 🎵 STATES */
  const [track, setTrack] = useState(songsData[0]);
  const [playStatus, setPlayStatus] = useState(false);

  const [time, setTime] = useState({
    currentTime: { minute: 0, second: 0 },
    totalTime: { minute: 0, second: 0 },
  });

  /* ▶ PLAY */
  const play = () => {
    if (!audioRef.current) return;
    audioRef.current.play();
    setPlayStatus(true);
  };

  /* ⏸ PAUSE */
  const pause = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    setPlayStatus(false);
  };

  /* ▶ PLAY BY SONG ID */
  const playWithId = (id) => {
    setTrack(songsData[id]);
    setPlayStatus(true);
  };

  /* ⏮ PREVIOUS */
  const previous = () => {
    if (track.id > 0) {
      setTrack(songsData[track.id - 1]);
      setPlayStatus(true);
    }
  };

  /* ⏭ NEXT */
  const next = () => {
    if (track.id < songsData.length - 1) {
      setTrack(songsData[track.id + 1]);
      setPlayStatus(true);
    }
  };

  /* 🎯 SEEK SONG */
  const seekSong = (e) => {
    if (!audioRef.current) return;

    const percent =
      e.nativeEvent.offsetX / seekBg.current.offsetWidth;

    audioRef.current.currentTime =
      percent * audioRef.current.duration;
  };

  /* 🔥 AUTO PLAY WHEN TRACK CHANGES */
  useEffect(() => {
    if (playStatus && audioRef.current) {
      audioRef.current.play();
    }
  }, [track]);

  /* ⏱ TIME & SEEK BAR UPDATE */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const loadedMeta = () => {
      setTime((prev) => ({
        ...prev,
        totalTime: {
          minute: Math.floor(audio.duration / 60) || 0,
          second: Math.floor(audio.duration % 60) || 0,
        },
      }));
    };

    const updateTime = () => {
      setTime({
        currentTime: {
          minute: Math.floor(audio.currentTime / 60),
          second: Math.floor(audio.currentTime % 60),
        },
        totalTime: {
          minute: Math.floor(audio.duration / 60) || 0,
          second: Math.floor(audio.duration % 60) || 0,
        },
      });

      const progress =
        (audio.currentTime / audio.duration) * 100 || 0;

      if (seekBar.current) {
        seekBar.current.style.width = `${progress}%`;
      }
    };

    audio.addEventListener("loadedmetadata", loadedMeta);
    audio.addEventListener("timeupdate", updateTime);

    return () => {
      audio.removeEventListener("loadedmetadata", loadedMeta);
      audio.removeEventListener("timeupdate", updateTime);
    };
  }, []);

  return (
    <PlayerContext.Provider
      value={{
        audioRef,
        seekBg,
        seekBar,
        track,
        playStatus,
        play,
        pause,
        playWithId,
        previous,
        next,
        seekSong,
        time,
      }}
    >
      {children}

      {/* 🔊 AUDIO ELEMENT */}
      <audio ref={audioRef} src={track.file} preload="metadata" />
    </PlayerContext.Provider>
  );
};

export default PlayerContextProvider;
