"use client"

import TilfoejAction from "@/actions/TilfoejAction"
import { useActionState } from "react"

export default function DialogForm({ formDescription, name, animalDescription, age, imgID, cancel }) {

    const initialValue = {
        values: {
            name: "",
            description: "",
            age: undefined,
            assetId: undefined,
        },
        errors: {},
    }

    const [state, formAction, isPending] = useActionState(TilfoejAction, initialValue)


    return (
        <>
            <dialog id="rediger_tilfoej" className="dialogs">
                <h1>{formDescription}</h1>

                <form action={formAction}>

                    <div className="formGroup">
                        <label htmlFor="name">{name}</label>
                        <input type="text" name="name" id="name" defaultValue={state.values.name ?? ""} />
                        {state.erros?.name && <p className="error">{state.erros.name}</p>}
                    </div>
                    <div className="formGroup">
                        <label htmlFor="description">Beskrivelse{animalDescription}</label>
                        <input type="text" name="description" id="description" defaultValue={state.values.description ?? ""} />
                        {state.erros?.description && <p className="error">{state.erros.description}</p>}
                    </div>
                    <div className="formGroup">
                        <label htmlFor="age">{age}</label>
                        <input type="number" name="age" id="age" defaultValue={state.values.age ?? ""} />
                        {state.erros?.age && <p className="error">{state.erros.age}</p>}
                    </div>
                    <div className="formGroup">
                        <label htmlFor="assetId">{imgID}</label>
                        <input type="file" name="file" id="assetId" defaultValue={state.values.assetId ?? ""} />
                        {state.erros?.assetId && <p className="error">{state.erros.assetId}</p>}
                    </div>

                    <div className="dialog-buttons">
                        <button type='button' command="close" commandfor="rediger_tilfoej">{cancel}</button>

                        <button type="submit" disabled={isPending}>{isPending ? "Opretter dyr..." : "Opret dyr"}</button>
                    </div>
                </form>
            </dialog>
        </>
    )
}
