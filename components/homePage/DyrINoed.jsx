import Image from 'next/image'
import React from 'react'
import FetchData from '../FetchComponent/FetchData'

export default async function DyrINoed({ headline, paragraph, imageAlt }) {
    "use cache"

    const data = await FetchData("http://localhost:4000/api/v1/assets/12")

    return (
        <>
            <section className='dyrenoed__'>
                <div className='dyrenoed__textBox'>
                    <h1 className='dyrenoed__header'>{headline}</h1>
                    <p className='dyrenoed__paragraph'>{paragraph}</p>
                </div>

                <div className='dyrenoed__image'>
                    <Image
                        src={data.url}
                        alt={imageAlt}
                        width={data.width}
                        height={data.height}
                    />
                </div>
            </section>
        </>
    )
}
