import React from 'react'

export default function InformationBlocks({ informationArray }) {


    return (
        <>
            <section>
                {informationArray.map((block, index) => {
                    return (
                        <div key={index}>
                            {block.header && <h1>{block.header}</h1>}
                            {block.paragaph && <p>{block.paragaph}</p>}
                            {block.paragaph2 && <p>{block.paragaph2}</p>}
                        </div>
                    )
                })}
            </section>
        </>
    )
}
