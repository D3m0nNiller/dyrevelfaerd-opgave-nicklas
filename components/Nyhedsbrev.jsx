"use client"

import { CreatePost } from "@/actions/CreatePost"
import { refresh } from "next/cache"
import { useState } from "react"
import { z } from "zod"

const formSchema = z.object({
    name: z.string().trim().min(2, "Navnet skal mindst være 2 tegn"),
    email: z.string().trim().email("Indtast en gyldig emailadresse")
})

export default function Nyhedsbrev({ headline, paragraph, firstInput, secondInput, button }) {

    const [errors, setErrors] = useState({})

    function handleSubmit(e) {
        // e.preventDefault()

        const formData = new FormData(e.target)

        const data = {
            name: formData.get("name"),
            email: formData.get("email")
        }

        const validation = formSchema.safeParse(data)

        if (!validation.success) {
            setErrors(validation.error.flatten().fieldErrors)
            return
        }

        setErrors({})
    }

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
                    <form noValidate onSubmit={handleSubmit} action={CreatePost} className='nyhedsbrev__form'>

                        <label htmlFor="name" className="sr-only">Name</label>

                        <input
                            type="text"
                            name="name"
                            id="name"
                            placeholder={firstInput}
                            className="nyhedsbrev__nameInput"
                        />

                        {errors.name && <p className="nyhedsbrev__nameError">{errors.name[0]}</p>}

                        <label htmlFor="email" className="sr-only">Email</label>

                        <input
                            type="email"
                            name="email"
                            id="email"
                            placeholder={secondInput}
                            className="nyhedsbrev__emailInput"
                        />

                        {errors.email && <p className="nyhedsbrev__emailError">{errors.email[0]}</p>}

                        <button type="submit">{button}</button>

                    </form>
                </div>
            </section>
        </>
    )
}
