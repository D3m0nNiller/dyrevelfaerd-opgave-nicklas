import React from 'react'
import FetchData from '../FetchComponent/FetchData'

export default async function InformationBlocks() {
    "use cache"

    const data = await FetchData("http://localhost:4000/api/v1/abouts")

    return (
        <>
            <section className='information__'>
                {data.map((about) => {
                    return (
                        <div key={about.id} className='information__block'>
                            <h1 className='information__header'>{about.title}</h1>
                            <p className='information__paragraph'>{about.content}</p>
                        </div>
                    )
                })}
            </section>
        </>
    )
}
