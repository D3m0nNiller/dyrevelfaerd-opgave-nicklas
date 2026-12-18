"use client"

import RedigerAnimalAction from "@/actions/RedigerAnimalAction"
import { useActionState, useEffect, useRef, useState } from "react"

export default function RedigerAnimal({ animal }) {

    const initialValue = {
        values: {
            name: animal?.name ?? "",
            description: animal?.description ?? "",
            age: animal?.age ?? "",
            assetId: animal?.asset.id ?? "",
            id: animal?.id ?? "",
        },
        errors: {},
        success: false,
    }

    const [state, formAction, isPending] = useActionState(RedigerAnimalAction, initialValue)
    const dialogRef = useRef(null)
    const [replaceAsset, setReplaceAsset] = useState(false)

    useEffect(() => {
        if (state.success) {
            dialogRef.current?.close()
        }
    }, [state.success])


    return (
        <>
            <dialog ref={dialogRef} id="editAnimal" className="dialogs">
                <h1>Redigér dyr</h1>

                <form action={formAction}>
                    <input type="hidden" name="id" value={animal?.id ?? ""} />
                    <input type="hidden" name="assetId" value={animal?.asset.id ?? ""} />

                    <div className="formGroup">
                        <label htmlFor="edit-animal-name">Navn</label>
                        <input type="text" name="name" id="edit-animal-name" defaultValue={state.values.name ?? animal?.name ?? ""} />
                        {state.errors?.name && <p className="error">{state.errors.name}</p>}
                    </div>
                    <div className="formGroup">
                        <label htmlFor="edit-animal-description">Beskrivelse</label>
                        <input type="text" name="description" id="edit-animal-description" defaultValue={state.values.description ?? animal?.description ?? ""} />
                        {state.errors?.description && <p className="error">{state.errors.description}</p>}
                    </div>
                    <div className="formGroup">
                        <label htmlFor="edit-animal-age">Alder</label>
                        <input type="number" name="age" id="edit-animal-age" defaultValue={state.values.age ?? animal?.age ?? ""} />
                        {state.errors?.age && <p className="error">{state.errors.age}</p>}
                    </div>

                    <button type="button" className="optional-input" onClick={() => setReplaceAsset(current => !current)}>
                        {replaceAsset ? "Behold eksisterende billede" : "Tilføj nyt billede"}
                    </button>

                    {replaceAsset && (
                        <div className="formGroup">
                            <label htmlFor="edit-animal-file">Nyt billede</label>
                            <input type="file" name="file" id="edit-animal-file" accept="image/jpeg" />
                            {state.errors?.file && <p className="error">{state.errors.file}</p>}
                        </div>
                    )}

                    {state.errors?.general && <p className="error">{state.errors.general}</p>}

                    <div className="dialog-buttons">
                        <button type='button' command="close" commandfor="editAnimal">Fortryd</button>

                        <button type="submit" disabled={isPending}>{isPending ? "Gemmer..." : "Gem"}</button>
                    </div>
                </form>
            </dialog>
        </>
    )
}
