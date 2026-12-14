
"use server"

import { z } from "zod";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const formSchema = z.object({
    password: z.string().max(4).min(4, "Skriv det korrekte password"),
    username: z.string().trim(),
});

export default async function AdminAccess(prevState, formData) {
    const username = formData.get('username')
    const password = formData.get('password')
    console.log(username, password);

    const cookieStore = await cookies()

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

    if (!adminResponse.ok) {
        return {
            username,
            errors: {},
            message: "Forkert username eller password."
        }
    }
    const data = await adminResponse.json()
    cookieStore.set("accessToken", data.token, {
        maxAge: 60 * 60,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    })

    redirect("/admin")
}