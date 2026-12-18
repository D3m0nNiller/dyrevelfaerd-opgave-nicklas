"use server"

import * as z from "zod"
import { getAccessToken } from "@/lib/auth/accessToken"
import { requireUser } from "@/lib/auth/permissions"
import { updateTag } from "next/cache"

const updateAnimalScema = z.object({
    id: z.string().min(1, "Dyr-id mangler."),
    assetId: z.string().min(1, "Billed-id mangler."),
    name: z.string().min(2, "Navn skal være mindst 2 karakterer."),
    description: z.string().min(10, "Breskrivelsen skal være mindst 10 karakterer langt."),
    age: z.coerce.number().positive("Dage skal være et positivt tal."),
    file: z.file().max(2_000_000, "Filen må maksimalt være 2 mb").mime(["image/jpeg"], "Filen skal være i jpg format").optional(),
})

export default async function RedigerAnimalAction(prevState, formData) {
    await requireUser()

    const data = Object.fromEntries(formData)
    if (data.file?.size === 0) {
        delete data.file
    }

    const accessToken = await getAccessToken()

    const validated = updateAnimalScema.safeParse(data)

    if (!validated.success) {
        return {
            values: data,
            errors: z.flattenError(validated.error).fieldErrors,
            success: false
        }
    }

    const { id, assetId, file, ...animalData } = validated.data
    let updatedAssetId = assetId

    if (file) {
        const assetFormData = new FormData()
        assetFormData.append("file", file)

        const assetResponse = await fetch("http://localhost:4000/api/v1/assets", {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + accessToken
            },
            body: assetFormData
        })

        if (!assetResponse.ok) {
            return {
                values: data,
                errors: { file: ["Billedet kunne ikke uploades."] },
                success: false
            }
        }

        const asset = await assetResponse.json()
        updatedAssetId = asset.id
    }

    const response = await fetch(`http://localhost:4000/api/v1/animals/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + accessToken
        },
        body: JSON.stringify({
            ...animalData,
            assetId: updatedAssetId,
        })
    })

    if (!response.ok) {
        return {
            values: data,
            errors: { general: ["Dyret kunne ikke opdateres."] },
            success: false
        }
    }

    updateTag("allAnimals")

    return { values: data, errors: undefined, success: true }
}