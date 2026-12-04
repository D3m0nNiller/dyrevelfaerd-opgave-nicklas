import Image from 'next/image'
import React from 'react'

export default function DyrINoed({ headline, paragraph, image, imageAlt }) {
    return (
        <>
            <section>
                <div>
                    <h1>{headline}</h1>
                    <p>{paragraph}</p>
                </div>

                <div>
                    <Image
                        src={image}
                        alt={imageAlt}
                    />
                </div>
            </section>
        </>
    )
}
