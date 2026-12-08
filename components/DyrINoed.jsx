import Image from 'next/image'
import React from 'react'


export default async function DyrINoed({ headline, paragraph, imageLink, imageAlt, imageWidth, imageHeight }) {

    return (
        <>
            <section className='dyrenoed__'>
                <div className='dyrenoed__textBox'>
                    <h1 className='dyrenoed__header'>{headline}</h1>
                    <p className='dyrenoed__paragraph'>{paragraph}</p>
                </div>

                <div className='dyrenoed__image'>
                    <Image
                        src={imageLink}
                        alt={imageAlt}
                        width={imageWidth}
                        height={imageHeight}
                    />
                </div>
            </section>
        </>
    )
}