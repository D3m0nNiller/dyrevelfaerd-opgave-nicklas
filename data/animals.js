import FetchData from "@/components/FetchComponent/FetchData";
import { cacheLife, cacheTag } from "next/cache";

export async function getAnimalData() {
    "use cache"
    cacheLife("max")
    cacheTag("allAnimals")

    return Promise.all([
        FetchData("http://localhost:4000/api/v1/animals"),
    ]);
}

export async function getAnimal(id) {
    "use cache"

    return await FetchData(`http://localhost:4000/api/v1/animals/${id}`)
}