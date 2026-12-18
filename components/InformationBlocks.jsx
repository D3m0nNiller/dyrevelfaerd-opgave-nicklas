import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function InformationBlocks({ img, animalLink, id, imgLink, imgAlt, imgWidth, imgHeight, title, content, extra, beenOn }) {
    return (
        <>
            <Link href={`/${animalLink}/${id}`} className='information__block'>
                {img && <Image src={imgLink} alt={imgAlt} width={imgWidth ?? 600} height={imgHeight ?? 600} />}
                {title && <h1 className='information__header'>{title}</h1>}
                {content && <p className='information__paragraph'>{content}</p>}
                {extra && <p className='information__extra'>{extra}</p>}
                {beenOn && <p className='information__beenOn'>{beenOn}</p>}
            </Link>
        </>
    )
}