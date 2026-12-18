import AdminAnimals from "@/components/AdminAnimals";
import { requirePageUser } from "@/lib/auth/permissions";
import Logout from '@/actions/Logout'
import DialogForm from "@/components/DialogForm";
import { getAnimalData } from "@/data/animals";

export default async function Adminpage() {

    await requirePageUser()
    const [animals] = await getAnimalData();

    return (
        <>
            <div className="admin">
                <h1>Admin</h1>
                <button type="button" commandfor="rediger_tilfoej" command="show-modal">Tilføj dyr</button>
            </div>

            <AdminAnimals animals={animals} />

            <dialog id="logout-question" className="dialogs">
                <h1>Er du sikker på du ville logge ud?</h1>

                <div className="dialog-buttons">
                    <button command="close" commandfor="logout-question">
                        Fortryd
                    </button>

                    <form action={Logout}>
                        <button type="submit">
                            Log ud
                        </button>
                    </form>
                </div>
            </dialog>

            <DialogForm formDescription="Tilføj dyr" name="Navn" age="Alder" imgID="Billed Id" cancel="Fortryd" finish="Tilføj" />
        </>
    )
}
