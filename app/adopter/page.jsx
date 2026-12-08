import AdoptAnimal from '@/components/AdoptAnimal'
import FetchData from '@/components/FetchComponent/FetchData'
import InformationBlocks from '@/components/InformationBlocks'
import React from 'react'

export default async function page() {
    "use cache"
    const [adopt, animals] =
        await Promise.all([
            FetchData("http://localhost:4000/api/v1/adoptsections/3"),
            FetchData("http://localhost:4000/api/v1/animals"),
        ])

    return (
        <>
            <AdoptAnimal headline={adopt.title} paragraph={adopt.content} adoptLink={adopt.asset.url} adoptAlt="Adopter et internatdyr" adoptHeight={adopt.asset.height} adoptWidth={adopt.asset.width} />

            <section className="information__">
                <h1 className='information__blivFrivillig'>Dyr hos os</h1>
                {animals.map(animal => (
                    <InformationBlocks key={animal.id} img={true} imgLink={animal.asset.url} imgAlt="Dyr hos os" imgHeight={animal.asset.height} imgWidth={animal.asset.width} title={animal.name} content={animal.description} />
                ))}
            </section>
        </>
    )
}
