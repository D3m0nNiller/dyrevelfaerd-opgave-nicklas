"use client"

import React from 'react'

export default function Nyhedsbrev({ headline, paragraph, firstInput, secondInput, button }) {
    return (
        <>
            <section>
                <div>
                    <h2>
                        {headline}
                    </h2>

                    <p>
                        {paragraph}
                    </p>
                </div>

                <div>
                    <form noValidate>
                        <input type="text" name={firstInput} id={firstInput} placeholder={firstInput} />
                        <input type="email" name={secondInput} id={secondInput} placeholder={secondInput} />

                        <button type="submit">{button}</button>
                    </form>
                </div>
            </section>
        </>
    )
}
