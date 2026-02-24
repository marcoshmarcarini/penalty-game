'use client'
import Image from "next/image";

export default function Bola(){
    return(
        <Image src={`/img/ball_transparent.png`} width={50} height={50} alt={`Bola`} loading="eager" />
    )
}