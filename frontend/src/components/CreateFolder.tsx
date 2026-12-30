import {useState} from "react";
import NameInput from "../inputParts/NameInput.tsx";
import PathInput from "../inputParts/PathInput.tsx";


export default function CreateFolder() {

    const [name, setName] = useState("");
    const [path, setPath] = useState("");

    const frm = document.querySelector('#fromSelector');

    frm?.addEventListener('submit', e => doSubmit(e));

    function doSubmit(e : any){
        e.preventDefault();
        // const formData = new FormData(frm);
        // const data = Object.fromEntries(formData)
        const theData={
            name,
            path
        }
        console.log(theData);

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