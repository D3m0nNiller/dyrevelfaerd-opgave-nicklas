"use client"

import { useState } from "react"
import AdminAnimalRow from "@/components/AdminAnimalRow"
import RedigerAnimal from "@/components/RedigerAnimal"

export default function AdminAnimals({ animals }) {
    const [selectedAnimal, setSelectedAnimal] = useState(null)

    return (
        <>
            <section className='edit__'>
                {animals.map(animal => (
                    <AdminAnimalRow
                        key={animal.id}
                        animal={animal}
                        onEdit={setSelectedAnimal}
                        firstButton="Redigér"
                        secondButton="Slet"
                    />
                ))}
            </section>

            <RedigerAnimal
                key={selectedAnimal?.id ?? "no-selection"}
                animal={selectedAnimal}
            />
        </>
    )
}
