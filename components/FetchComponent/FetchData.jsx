export default async function FetchData(url) {
    const response = await fetch(url)

    if (!response.ok) {
        throw new Error("Failed to fetch the data you requested")
    }

    const data = await response.json()

    return data
}
