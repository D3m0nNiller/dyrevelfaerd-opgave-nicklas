
"use client"

import { CreatePost } from "@/actions/CreatePost"
import { useActionState, useEffect } from "react"

export default function Nyhedsbrev({ headline, paragraph, firstInput, secondInput, button }) {

    const initialState = {
        name: "",
        email: "",
        errors: {},
    }

    const [state, formAction, isPending] = useActionState(CreatePost, initialState)

    useEffect(() => {
        console.log("CLIENT: State updated:", state)
        console.log("CLIENT: Is pending:", isPending)
    }, [state, isPending])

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
                    <form noValidate action={formAction} className='nyhedsbrev__form'>

                        <label htmlFor="name" className="sr-only">Name</label>

                        <input
                            type="text"
                            name="name"
                            id="name"
                            placeholder={firstInput}
                            className="nyhedsbrev__nameInput"
                            defaultValue={state.name}
                        />

                        {state.errors?.name && (
                            <p className="nyhedsbrev__nameError">
                                {state.errors.name[0]}
                            </p>
                        )}

                        <label htmlFor="email" className="sr-only">Email</label>

                        <input
                            type="email"
                            name="email"
                            id="email"
                            placeholder={secondInput}
                            className="nyhedsbrev__emailInput"
                            defaultValue={state.email}
                        />

                        {state.errors?.email && (
                            <p className="nyhedsbrev__emailError">
                                {state.errors.email[0]}
                            </p>
                        )}

                        {state.message && <p>{state.message}</p>}

                        <button type="submit" disabled={isPending}>
                            {isPending ? "Sender..." : button}
                        </button>

                    </form>
                </div>
            </section>
        </>
    )
}
