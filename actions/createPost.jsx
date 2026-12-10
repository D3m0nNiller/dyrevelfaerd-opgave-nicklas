'use server'

import { redirect } from "next/navigation";



export async function CreatePost(formData) {
    const name = formData.get('name')
    const email = formData.get('email')

    console.log(name, email);

    const postFetching = await fetch("http://localhost:4000/api/v1/subscribers", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email })
    })

    const data = await postFetching.json()

    // return data
    redirect("/signed_in")

}