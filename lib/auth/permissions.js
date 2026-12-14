import { redirect } from "next/navigation";
import auth from ".";

export async function requireUser() {
    const session = await auth()

    if (!session?.user) {
        throw new Error("Unauthorized")
    }

    return session.user
}

export async function requirePageUser() {

    const session = await auth()

    if (!session?.user) {
        redirect("/AdminLoginFormularAnimal")
    }

    return session.user

}