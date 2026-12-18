"use server"

import * as z from "zod"
import { getAccessToken } from "@/lib/auth/accessToken";
import { requireUser } from "@/lib/auth/permissions";
import { updateTag } from "next/cache";

const createAnimalScema = z.object({
    name: z.string().min(2, "Navn skal være mindst 2 karakterer."),
    description: z.string().min(10, "Breskrivelsen skal være mindst 10 karakterer langt."),
    age: z.coerce.number().positive("Dage skal være et positivt tal."),
    file: z.file().max(2_000_000, "Filen må maksimalt være 2 mb").mime(["image/jpeg"], "Filen skal være i jpg format"),
})

export default async function TilfoejAction(prevState, formData) {
    await requireUser()

    const data = Object.fromEntries(formData)

    const accessToken = await getAccessToken()

    const validated = createAnimalScema.safeParse(data)

    if (!validated.success) {
        return {
            values: { data }, erros: z.flattenError(validated.error).fieldErrors
        }
    }

    const assetReponse = await fetch("http://localhost:4000/api/v1/assets", {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + accessToken
        },
        body: formData
    })

    const asset = await assetReponse.json()
    const { file, ...animalData } = validated.data

    const reponse = await fetch("http://localhost:4000/api/v1/animals", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + accessToken
        },
        body: JSON.stringify({
            ...animalData,
            assetId: asset.id,
        })
    })

    const createdAnimal = await reponse.json()

    updateTag("allAnimals")

    return { values: { data }, erros: undefined }


}
