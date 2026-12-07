"use client"

import React from 'react'

export default function Nyhedsbrev({ headline, paragraph, firstInput, secondInput, button }) {
    return (
        <>
            <section className='nyhedsbrev__'>
                <div className='nyhedsbrev__textBox'>
                    <h2 className='nyhedsbrev__header'>
                        {headline}
                    </h2>

                    <p className='nyhedsbrev__paragraph'>
                        {paragraph}
                    </p>
                </div>

                <div className='nyhedsbrev__formBox'>
                    <form noValidate className='nyhedsbrev__form'>
                        <input type="text" name={firstInput} id={firstInput} placeholder={firstInput} />
                        <input type="email" name={secondInput} id={secondInput} placeholder={secondInput} />

                        <button type="submit">{button}</button>
                    </form>
                </div>
            </section>
        </>
    )
}
