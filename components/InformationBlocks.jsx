import React from 'react'

export default function InformationBlocks({ title, content }) {
    return (
        <div className='information__block'>
            <h1 className='information__header'>{title}</h1>
            <p className='information__paragraph'>{content}</p>
        </div>
    )
}