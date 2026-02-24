"use client";
import { useEffect, useState } from "react";
import Bola from "../Bola/page";
import Gollkeeper from "../Golkeeper/page";
import styles from "./Shoot.module.css";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import Placar from "../Placar/page";

export default function Shoot() {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const [scaleBall, setScaleBall] = useState(1);
  const [x, setX] = useState(50);
  const [y, setY] = useState(60);
  const [alturaContainer, setAlturaContainer] = useState(0);
  const yDaBola = useMotionValue(0);

  useEffect(() => {
    if (constraintsRef.current) {
      setAlturaContainer(constraintsRef.current.clientHeight);
    }
  }, []);

  const escalaDinamica = useTransform(
    yDaBola,
    [0, -200, -alturaContainer],
    [1, 1.5, 0.5],
  );

  const styleContainer = {
    width: `${x}vw`,
    height: `${y}vh`,
  };

  useMotionValueEvent(yDaBola, "change", (latest) => {
    console.log("Y:", latest);
  });

  return (
    <>
      <div
        className={`w-screen h-screen overflow-hidden flex items-center justify-center bottom-0`}
      >
        <Placar score={0} addPoint={() => {}}/>
        <div className={`${styles.golkeeper}`}>
          <motion.div>
            <Gollkeeper />
          </motion.div>
        </div>
        <div
          ref={constraintsRef}
          className={`${styles.container_shoot}`}
          style={{ width: styleContainer.width, height: styleContainer.height }}
        >
          <div
            className={`w-screen  overflow-hidden flex items-center justify-center bottom-0`}
          >
            <div className={`${styles.bola}`}>
              <motion.div
                drag
                dragConstraints={constraintsRef}
                whileDrag={{
                  transition: { duration: 0.2 },
                }}
                dragElastic={0}
                initial={{ scale: 1 }}
                style={{ y: yDaBola, scale: escalaDinamica }}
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
