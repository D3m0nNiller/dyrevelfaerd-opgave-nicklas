
export default function DialogForm() {
    return (
        <>
            <dialog id="rediger_tilfoej">
                <h1>Rediger/Tilføj dyr</h1>

                <form>
                    <label htmlFor="animalName">Navn</label>
                    <input type="text" name="animalName" id="animalName" />

                    <label htmlFor="description">Beskrivelse</label>
                    <input type="text" name="description" id="description" />

                    <label htmlFor="age">Alder</label>
                    <input type="number" name="age" id="age" />

                    <label htmlFor="imageID">Billed Id</label>
                    <input type="file" name="imageID" id="imageID" />

                    <button type='button' command="close" commandfor="rediger_tilfoej">Fortryd tilføjelse</button>

                    <button type="submit">Tilføj/Gem</button>
                </form>
            </dialog>
        </>
    )
}
