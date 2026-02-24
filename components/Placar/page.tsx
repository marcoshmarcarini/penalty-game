'use client'

import {create} from "zustand";
import styles from "./Placar.module.css";


interface PlacarProps {
    score: number;
    addPoint: () => void;
}


export default function Placar(placar: PlacarProps) {

    const useScore = create((set) => ({
        placar: placar.score,
        addPoint: () => set((state: PlacarProps) => ({placar: state.score + 1}))     
    }))


    return(
        <div className={`${styles.placar}`}>
            <h1 className={`${styles.text_placar}`}>{useScore((state: any) => state.score)}</h1>
        </div>
    )
}