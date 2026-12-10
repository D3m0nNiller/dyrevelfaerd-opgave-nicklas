
'use server'

import { redirect } from "next/navigation";
import { z } from "zod";

const formSchema = z.object({
    name: z.string().trim().min(2, "Navnet skal mindst være 2 tegn"),
    email: z.string().trim().pipe(
        z.email("Indtast en gyldig emailadresse")
    ),
});

export async function CreatePost(prevState, formData) {

    const name = formData.get('name')
    const email = formData.get('email')

    const validation = formSchema.safeParse({
        name,
        email
    })

    if (!validation.success) {
        return {
            name,
            email,
            errors: validation.error.flatten().fieldErrors,
        }
    }

    const postFetching = await fetch("http://localhost:4000/api/v1/subscribers", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(validation.data)
    })

    if (!postFetching.ok) {
        return {
            name,
            email,
            errors: {},
            message: "Kunne ikke oprette tilmeldingen."
        }
    }

    redirect("/signed_in")
}
