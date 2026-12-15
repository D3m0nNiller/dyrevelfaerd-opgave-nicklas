import AdminAnimalRow from "@/components/AdminAnimalRow";
import FetchData from "@/components/FetchComponent/FetchData";
import { requirePageUser } from "@/lib/auth/permissions";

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
                <button type="button">Tilføj dyr</button>
            </div>

            <section className='edit__'>
                {animals.map(animal => (
                    <AdminAnimalRow key={animal.id} imgAlt={animal.name} imgHeight={animal.asset.height} imgLink={animal.asset.url} imgWidth={animal.asset.width} animalName={animal.name} firstButton="Redigér" secondButton="Slet" />
                ))}
            </section>
        </>
    )
}
