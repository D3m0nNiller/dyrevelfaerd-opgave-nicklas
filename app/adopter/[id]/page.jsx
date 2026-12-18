
import { Suspense } from 'react'
import Image from 'next/image'
import DetailsLoading from '@/loadingSuspense/loadingComponents'
import { getAnimal } from '@/data/animals'

export default function Page({ params }) {
    return (
        <Suspense fallback={<DetailsLoading />}>
            <AnimalDetails params={params} />
        </Suspense>
    )
}

async function AnimalDetails({ params }) {
    const { id } = await params

    await getAnimal()

    const animalId = await getAnimal(id)

    return (
        <section className='details__'>
            <div className="details__imageBox">
                <Image
                    src={animalId.asset.url}
                    alt={animalId.name}
                    width={animalId.asset.width}
                    height={animalId.asset.height}
                />
            </div>

            <div className="details__nameAge">
                <h1 className='details__name'>
                    {animalId.name}
                </h1>

                <p className='details__age'>
                    {animalId.age} år gammel
                </p>
            </div>

            <p className='details__description'>
                {animalId.description}
            </p>
        </section>
    )
}
