"use client"

import { useState } from "react"
import InformationBlocks from "./InformationBlocks"

export default function SeeMore({ animals = [], limit = 3 }) {
    const [showAll, setShowAll] = useState(false)

    const visibleAnimals = showAll
        ? animals
        : animals.slice(0, limit)

    return (
        <>
            {visibleAnimals.map(animal => (
                <InformationBlocks
                    key={animal.id}
                    animalLink="adopter"
                    id={animal.id}
                    img={true}
                    imgLink={animal.asset.url}
                    imgAlt="Dyr hos os"
                    imgHeight={animal.asset.height}
                    imgWidth={animal.asset.width}
                    title={animal.name}
                    content={animal.description}
                />
            ))}

            {animals.length > limit && (
                <div className="information__buttonDiv">
                    <button
                        className="information__seeMore"
                        onClick={() => setShowAll(!showAll)}
                    >
                        {showAll ? "Vis færre dyr" : "Vis flere dyr"}
                    </button>
                </div>
            )}
        </>
    )
}