import Image from 'next/image'
import React from 'react'

export default function AdoptAnimal({ headline, paragraph, adoptLink, adoptAlt, adoptWidth, adoptHeight }) {
    return (
        <>
            <section className='adopt__'>
                <div className='adopt__textBox'>
                    <h1 className='adopt__header'>{headline}</h1>
                    <p className='adopt__paragraph'>{paragraph}</p>
                </div>

                <div className='adopt__image'>
                    <Image
                        src={adoptLink}
                        alt={adoptAlt}
                        width={adoptWidth}
                        height={adoptHeight}
                    />
                </div>
            </section>
        </>
    )
}
