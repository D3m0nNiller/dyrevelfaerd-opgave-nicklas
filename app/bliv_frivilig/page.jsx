import AdoptAnimal from '@/components/AdoptAnimal'
import DyrINoed from '@/components/DyrINoed'
import FetchData from '@/components/FetchComponent/FetchData'
import InformationBlocks from '@/components/InformationBlocks'
import Nyhedsbrev from '@/components/Nyhedsbrev'
import Head from 'next/head'
import React from 'react'

export default async function page() {
    "use cache"
    const [dyrINoed, volunteers, adopt] =
        await Promise.all([
            FetchData("http://localhost:4000/api/v1/assets/12"),
            FetchData("http://localhost:4000/api/v1/volunteers"),
            FetchData("http://localhost:4000/api/v1/adoptsections/3"),
        ])

    return (
        <>
            <Head>
                <title>Bliv Frivillig</title>
            </Head>

            <DyrINoed headline="Står du med et dyr i nød" paragraph="Ring til Dyrenes Vagtcentral på 1812 og få råd og hjælp håndering af dyr." imageLink={dyrINoed.url} imageAlt="Hjælpene hånd til et dyr i nød" imageWidth={dyrINoed.width} imageHeight={dyrINoed.height} />


            <section className="information__">
                <h1 className='information__blivFrivillig'>Bliv frivillig</h1>
                {volunteers.map(volunter => (
                    <InformationBlocks key={volunter.id} headline="Bliv frivillig" img={true} imgLink={volunter.asset.url} imgAlt="A Volunter" imgHeight={volunter.asset.height} imgWidth={volunter.asset.width} title={volunter.title} content={volunter.content} extra={volunter.extra} />
                ))}
            </section>

            <Nyhedsbrev headline="Tilmeld dig vores nyhedsbrev" paragraph="Få inspiration og nyheder om dyrevelfærd og vores arbejde, direkte i din indbakke" firstInput="Navn" secondInput="Email" button="Tilmeld" />

            <AdoptAnimal headline={adopt.title} paragraph={adopt.content} adoptLink={adopt.asset.url} adoptAlt="Adopter et internatdyr" adoptHeight={adopt.asset.height} adoptWidth={adopt.asset.width} />
        </>
    )
}
export const metadata = {
    title: "Adopter"
}