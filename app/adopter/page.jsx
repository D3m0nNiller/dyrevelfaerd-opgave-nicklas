import AdoptAnimal from '@/components/AdoptAnimal'
import DyrINoed from '@/components/DyrINoed'
import FetchData from '@/components/FetchComponent/FetchData'
import InformationBlocks from '@/components/InformationBlocks'
import Nyhedsbrev from '@/components/Nyhedsbrev'
import SeeMore from '@/components/SeeMore'
import Head from 'next/head'
import React from 'react'


export default async function page() {
    "use cache"
    const [adopt, animals, dyrINoed] =
        await Promise.all([
            FetchData("http://localhost:4000/api/v1/adoptsections/3"),
            FetchData("http://localhost:4000/api/v1/animals"),
            FetchData("http://localhost:4000/api/v1/assets/12"),
        ])

    return (
        <>
            <Head>
                <title>Adopter</title>
            </Head>

            <AdoptAnimal headline={adopt.title} paragraph={adopt.content} adoptLink={adopt.asset.url} adoptAlt="Adopter et internatdyr" adoptHeight={adopt.asset.height} adoptWidth={adopt.asset.width} />

            <section className="information__">
                <h1 className='information__blivFrivillig'>Dyr hos os</h1>
                {animals.map(animal => (
                    <InformationBlocks key={animal.id} img={true} imgLink={animal.asset.url} imgAlt="Dyr hos os" imgHeight={animal.asset.height} imgWidth={animal.asset.width} title={animal.name} content={animal.description} />
                ))}
            </section>

            <SeeMore />

            <Nyhedsbrev headline="Tilmeld dig vores nyhedsbrev" paragraph="Få inspiration og nyheder om dyrevelfærd og vores arbejde, direkte i din indbakke" firstInput="Navn" secondInput="Email" button="Tilmeld" />

            <DyrINoed headline="Står du med et dyr i nød" paragraph="Ring til Dyrenes Vagtcentral på 1812 og få råd og hjælp håndering af dyr." imageLink={dyrINoed.url} imageAlt="Hjælpene hånd til et dyr i nød" imageWidth={dyrINoed.width} imageHeight={dyrINoed.height} />
        </>
    )
}
