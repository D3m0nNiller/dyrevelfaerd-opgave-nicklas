import { requirePageUser } from "@/lib/auth/permissions";

export default async function Adminpage() {
    await requirePageUser()

    return (
        <>
            <h1>admin</h1>
        </>
    )
}
