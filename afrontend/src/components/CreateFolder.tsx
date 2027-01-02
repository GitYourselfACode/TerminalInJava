import {useState} from "react";
import NameInput from "../inputParts/NameInput.tsx";
import PathInput from "../inputParts/PathInput.tsx";
import {SubmitContent} from "../Services/api.ts";


export default function CreateFolder() {

    const [name, setName] = useState("");
    const [path, setPath] = useState("");

    const frm = document.querySelector('#fromSelector');

    frm?.addEventListener('submit', async e => await doSubmit(e));

    async function doSubmit(e : any){
        e.preventDefault();
        // const formData = new FormData(frm);
        // const data = Object.fromEntries(formData)
        const theData={
            name,
            path
        }
        try {
            const response = await SubmitContent(theData, "CreateFolder");
            console.log(response);
        } catch (error) {
            console.error(error);
            console.log("There was a folder error");
        }
        //console.log(theData);

    }

    return(
        <div>
            <form id="fromSelector">
                <NameInput
                    value={name}
                    onChange={setName}
                    placeholder="undefined.txt"
                    required={true}
                />
                <PathInput
                    value={path}
                    onChange={setPath}
                    placeholder="/home/examplePlace"
                    label={""}
                    required={true}
                />
                <button type="submit"> Create Folder </button>
            </form>
        </div>
    )
}