
"use server"

import { z } from "zod";

const formSchema = z.object({
    password: z.string().max(4).min(4, "Skriv det korrekte password"),
    username: z.string().trim(),
});

export default async function AdminAccess(prevState, formData) {
    const username = formData.get('username')
    const password = formData.get('password')
    console.log(username, password);

    const validation = formSchema.safeParse({
        password,
        username
    })

    if (!validation.success) {
        return {
            username,
            errors: validation.error.flatten().fieldErrors,
            message: "",
            password: "",
        }
    }

    const adminResponse = await fetch("http://localhost:4000/auth/token", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(
            { username, password }
        )
    })

    // console.log(adminResponse, data);
    // return { username, password, errors }


    if (!adminResponse.ok) {
        return {
            username,
            errors: {},
            message: "Forkert username eller password."
        }
    }
    const data = await adminResponse.json()
    return { username, password, errors: {}, message: "Du er logget ind" }
}
// token: data.token