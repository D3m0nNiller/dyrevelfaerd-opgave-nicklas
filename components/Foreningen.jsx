import Image from 'next/image'
import React from 'react'

export default async function Foreningen({ title, content, imgLink, imgAlt, imgWidth, imgHeight }) {
    return (
        <>

            <section className='foreningen__'>
                <div className='foreningen__textBox'>
                    <h1 className='foreningen__header'>
                        {title}
                    </h1>

                    <p className='foreningen__paragraph'>
                        {content}
                    </p>
                </div>

                <figure className='foreningen__image'>
                    <Image
                        src={imgLink}
                        alt={imgAlt}
                        width={imgWidth}
                        height={imgHeight}
                    />
                </figure>
            </section>
        </>
    )
}