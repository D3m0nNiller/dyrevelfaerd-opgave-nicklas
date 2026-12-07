import React from 'react'

export default function InformationBlocks({ informationArray }) {


    return (
        <>
            <section className='information__'>
                {informationArray.map((block, index) => {
                    return (
                        <div key={index}>
                            {block.header && <h1 className='information__header'>{block.header}</h1>}
                            {block.paragaph && <p className='information__paragraph'>{block.paragaph}</p>}
                            {block.paragaph2 && <p className='information__paragraph-2'>{block.paragaph2}</p>}
                        </div>
                    )
                })}
            </section>
        </>
    )
}
