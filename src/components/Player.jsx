import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { PlayerContext } from "../context/PlayerContext";

const Player = () => {
  const {
    track,
    playStatus,
    play,
    pause,
    seekBg,
    seekBar,
    time,
    previous,
    next,
    seekSong,
  } = useContext(PlayerContext);

  return (
    <div className="h-[10%] bg-black flex justify-between items-center text-white px-4">
      {/* LEFT */}
      <div className="hidden lg:flex items-center gap-4">
        <img className="w-12 rounded" src={track.image} alt="" />
        <div>
          <p>{track.name}</p>
          <p className="text-sm text-gray-400">{track.desc.slice(0, 12)}</p>
        </div>
      </div>

      {/* CENTER */}
      <div className="flex flex-col items-center gap-2 m-auto">
        <div className="flex gap-5 items-center">
          <img
            className="w-4 cursor-pointer"
            src={assets.shuffle_icon}
            alt=""
          />
          <img
            onClick={previous}
            className="w-4 cursor-pointer"
            src={assets.prev_icon}
            alt=""
          />

          {!playStatus ? (
            <img
              onClick={play}
              className="w-6 cursor-pointer"
              src={assets.play_icon}
              alt=""
            />
          ) : (
            <img
              onClick={pause}
              className="w-6 cursor-pointer"
              src={assets.pause_icon}
              alt=""
            />
          )}

          <img
            onClick={next}
            className="w-4 cursor-pointer"
            src={assets.next_icon}
            alt=""
          />
          <img className="w-4 cursor-pointer" src={assets.loop_icon} alt="" />
        </div>

        {/* SEEK BAR */}
        <div className="flex items-center gap-3 text-sm">
          <p>
            {time.currentTime.minute}:
            {String(time.currentTime.second).padStart(2, "0")}
          </p>

          <div
            ref={seekBg}
            onClick={seekSong}
            className="w-[60vw] max-w-[500px] bg-gray-300 rounded-full cursor-pointer"
          >
            <hr
              ref={seekBar}
              className="h-1 border-none w-0 bg-green-600 rounded-full"
            />
          </div>

          <p>
            {time.totalTime.minute}:
            {String(time.totalTime.second).padStart(2, "0")}
          </p>
        </div>
      </div>

      {/* RIGHT */}
      <div className="hidden lg:flex items-center gap-3 opacity-75">
        <img className="w-4" src={assets.queue_icon} alt="" />
        <img className="w-4" src={assets.volume_icon} alt="" />
        <div className="w-20 bg-white h-1 rounded"></div>
      </div>
    </div>
  );
};

export default Player;
