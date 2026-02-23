"use client";

import styles from "./Estadio.module.css";

export default function Estadio() {
  return (
    <>
      <div
        className={`w-screen h-screen touch-none overscroll-none overflow-hidden bg-green-800 flex items-center justify-center absolute z-[-1]`}
      >
        <video className={`${styles.estadio}`} src={`/video/background_min.mp4`} autoPlay loop muted></video>
      </div>
    </>
  );
}
