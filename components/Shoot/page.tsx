"use client";
import { useState } from "react";
import Bola from "../Bola/page";
import Gollkeeper from "../Golkeeper/page";
import styles from "./Shoot.module.css";

import { motion } from "framer-motion";
import { useRef } from "react";

export default function Shoot() {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const [scaleBall, setScaleBall] = useState(1);


  const handleDragStart = () => {
    setScaleBall(1.2);
  }
  const handleDragEnd = () => {
    setScaleBall(0.6);
  }


  

  


  return (
    <>
      <div
        className={`w-screen h-screen overflow-hidden flex items-center justify-center bottom-0`}
      >
        <div className={`${styles.golkeeper}`}>
          <Gollkeeper />
        </div>
        <div ref={constraintsRef} className={`${styles.container_shoot}`}>
          <div
            className={`w-screen  overflow-hidden flex items-center justify-center bottom-0`}
          >
            <div className={`${styles.bola}`}>
              <motion.div
                drag
                dragConstraints={constraintsRef}
                whileDrag={{
                  scale: scaleBall,
                }}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                dragElastic={0}
              >
                <Bola />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
