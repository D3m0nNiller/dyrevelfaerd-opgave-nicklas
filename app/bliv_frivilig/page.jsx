import DyrINoed from '@/components/DyrINoed'
import FetchData from '@/components/FetchComponent/FetchData'
import InformationBlocks from '@/components/InformationBlocks'
import React from 'react'

export default async function page() {
    "use cache"
    const [dyrINoed, volunteers] =
        await Promise.all([
            FetchData("http://localhost:4000/api/v1/assets/12"),
            FetchData("http://localhost:4000/api/v1/volunteers"),
        ])

    return (
        <>
            <DyrINoed headline="Står du med et dyr i nød" paragraph="Ring til Dyrenes Vagtcentral på 1812 og få råd og hjælp håndering af dyr." imageLink={dyrINoed.url} imageAlt="Hjælpene hånd til et dyr i nød" imageWidth={dyrINoed.width} imageHeight={dyrINoed.height} />

            <section className="information__">
                {volunteers.map(volunter => (
                    <InformationBlocks key={volunter.id} img={true} imgLink={volunter.asset.url} imgAlt="A Volunter" imgHeight={volunter.asset.height} imgWidth={volunter.asset.width} title={volunter.title} content={volunter.content} extra={volunter.extra} />
                ))}
            </section>
        </>
    )
}
