import Image from 'next/image'
import React from 'react'

export default function Foreningen({ headline, paragraph, image, imgAlt }) {
    return (
        <>
            <section>
                <div>
                    <h1>
                        {headline}
                    </h1>

                    <p>
                        {paragraph}
                    </p>
                </div>

                <div>
                    <Image
                        src={image}
                        alt={imgAlt}
                    />
                </div>
            </section>
        </>
    )
}
