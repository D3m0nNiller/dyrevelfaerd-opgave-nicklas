import Image from 'next/image'
import React from 'react'

export default function Foreningen({ headline, paragraph, image, imgAlt }) {
    return (
        <>
            <section className='foreningen__'>
                <div className='foreningen__textBox'>
                    <h1 className='foreningen__header'>
                        {headline}
                    </h1>

                    <p className='foreningen__paragraph'>
                        {paragraph}
                    </p>
                </div>

                <div className='foreningen__image'>
                    <Image
                        src={image}
                        alt={imgAlt}
                    />
                </div>
            </section>
        </>
    )
}
