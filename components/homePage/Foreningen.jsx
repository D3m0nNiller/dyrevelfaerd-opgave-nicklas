import Image from 'next/image'
import React from 'react'
import FetchData from '../FetchComponent/FetchData'

export default async function Foreningen({ imgAlt }) {
    "use cache"
    const data = await FetchData("http://localhost:4000/api/v1/adoptsections/1")
    return (
        <>

            <section className='foreningen__'>
                <div className='foreningen__textBox'>
                    <h1 className='foreningen__header'>
                        {data.title}
                    </h1>

                    <p className='foreningen__paragraph'>
                        {data.content}
                    </p>
                </div>

                <figure className='foreningen__image'>
                    <Image
                        src={data.asset.url}
                        alt={imgAlt}
                        width={data.asset.width}
                        height={data.asset.height}
                    />
                </figure>
            </section>
        </>
    )
}
