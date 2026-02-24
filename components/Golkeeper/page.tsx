'use client'
import Image from "next/image"

export default function Gollkeeper() {
    return(
        <Image src={`/img/golkeeper_front.png`} width={45} height={45} alt={`Golkeeper`} loading="eager" />
    )
}