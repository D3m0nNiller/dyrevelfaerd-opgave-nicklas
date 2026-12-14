import Image from 'next/image'
import React from 'react'

export default function AdminAnimalRow({ imgAlt, imgLink, imgHeight, imgWidth, animalName, firstButton, secondButton }) {
    return (
        <section className='edit__'>
            <div className='edit__leftSide'>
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
            </div>

            <div className='edit__rightSide'>
                <button type="button" className='edit__firstButton'>{firstButton}</button>
                <button type="button" className='edit__secondButton'>{secondButton}</button>
            </div>
        </section>
    )
}
