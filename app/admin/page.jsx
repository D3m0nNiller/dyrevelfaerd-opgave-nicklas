import AdminAnimalRow from "@/components/AdminAnimalRow";
import FetchData from "@/components/FetchComponent/FetchData";
import { requirePageUser } from "@/lib/auth/permissions";
import Logout from '@/actions/Logout'
import DialogForm from "@/components/DialogForm";

async function getAnimalData() {
    "use cache"
    return Promise.all([
        FetchData("http://localhost:4000/api/v1/animals"),
    ]);
}

export default async function Adminpage() {

    await requirePageUser()
    const [animals] = await getAnimalData();

    return (
        <>
            <div className="admin">
                <h1>Admin</h1>
                <button type="button" commandfor="rediger_tilfoej" command="show-modal">Tilføj dyr</button>
            </div>

            <section className='edit__'>
                {animals.map(animal => (
                    <AdminAnimalRow key={animal.id} imgAlt={animal.name} imgHeight={animal.asset.height} imgLink={animal.asset.url} imgWidth={animal.asset.width} animalName={animal.name} firstButton="Redigér" secondButton="Slet" />
                ))}
            </section>

            <dialog id="logout-question">
                <h1>Er du sikker på du ville logge ud?</h1>

                <div>
                    <button command="close" commandfor="logout-question">
                        Nej
                    </button>

                    <form action={Logout}>
                        <button type="submit">
                            Log ud
                        </button>
                    </form>
                </div>
            </dialog>

            <DialogForm />
        </>
    )
}
