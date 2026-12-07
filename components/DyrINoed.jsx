import Image from 'next/image'
import React from 'react'

export default function DyrINoed({ headline, paragraph, image, imageAlt }) {
    return (
        <>
            <section className='dyrenoed__'>
                <div>
                    <h1 className='dyrenoed__header'>{headline}</h1>
                    <p className='dyrenoed__paragraph'>{paragraph}</p>
                </div>

                <div className='dyrenoed__image'>
                    <Image
                        src={image}
                        alt={imageAlt}
                    />
                </div>
            </section>
        </>
    )
}
