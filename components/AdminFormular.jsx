"use client"

import AdminAccess from '@/actions/AdminAccess'
import { useActionState } from 'react'

export default function AdminFormular({ headline, firstInput, secondInput, button }) {

    const initialState = {
        username: "",
        errors: null,
        message: "",
        password: ""
    }

    const [state, formAction, isPending] = useActionState(AdminAccess, initialState)

    return (
        <section className="admin__">
            <h1 className="admin__header">
                {headline}
            </h1>

            <form action={formAction} noValidate>
                <label htmlFor={firstInput}>{firstInput}</label>
                <input type="text" name="username" id="username" placeholder={firstInput} defaultValue={state.username} />
                {state.errors?.username && (
                    <p className="nyhedsbrev__nameError">
                        {state.errors.username[0]}
                    </p>
                )}

                <label htmlFor={secondInput}>{secondInput}</label>
                <input type="password" name="password" id="password" placeholder={secondInput} />
                {state.errors?.password && (
                    <p className="nyhedsbrev__nameError">
                        {state.errors.password[0]}
                    </p>
                )}

                <button type="submit" disabled={isPending}>
                    {isPending ? "Loger in..." : button}
                </button>

                {state.message && (
                    <p>{state.message}</p>
                )}
            </form>
        </section>
    )
}
