import React from 'react'

export default function AdminFormular({ headline, firstInput, secondInput, button }) {
    return (
        <section className="admin__">
            <h1 className="admin__header">
                {headline}
            </h1>

            <form action="" noValidate>
                <label htmlFor={firstInput}>{firstInput}</label>
                <input type="email" name={firstInput} id={firstInput} placeholder={firstInput} />

                <label htmlFor={secondInput}>{secondInput}</label>
                <input type="password" name={secondInput} id={secondInput} placeholder={secondInput} />

                <button type="submit">{button}</button>
            </form>
        </section>
    )
}
