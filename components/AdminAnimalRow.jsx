import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function AdminAnimalRow({ imgAlt, imgLink, imgHeight, imgWidth, animalName, firstButton, secondButton }) {
    return (
        <article className='edit__row'>
            <div className='edit__imgBox'>
                <Image
                    src={imgLink}
                    alt={imgAlt}
                    width={imgWidth}
                    height={imgHeight}
                />
            </div>

            <h1 className='edit__name'>
                {animalName}
            </h1>

            <Link href="/admin" type="button" className='edit__firstButton'>{firstButton}</Link>
            <Link href="/admin" type="button" className='edit__secondButton'>{secondButton}</Link>
        </article>
    )
}
