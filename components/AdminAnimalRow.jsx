"use client"

import Image from 'next/image'

export default function AdminAnimalRow({ animal, onEdit, firstButton, secondButton }) {
    return (
        <article className='edit__row'>
            <div className='edit__imgBox'>
                <Image
                    src={animal.asset.url}
                    alt={animal.name}
                    width={animal.asset.width ?? 600}
                    height={animal.asset.height ?? 600}
                />
            </div>

            <h1 className='edit__name'>
                {animal.name}
            </h1>

            <button type="button" command="show-modal" commandfor="editAnimal" onClick={() => onEdit(animal)} className='edit__firstButton'>{firstButton}</button>
            <button type="button" className='edit__secondButton'>{secondButton}</button>
        </article>
    )
}
