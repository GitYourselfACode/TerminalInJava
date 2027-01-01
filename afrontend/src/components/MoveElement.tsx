import {useState} from "react";
import NameInput from "../inputParts/NameInput.tsx";
import PathInput from "../inputParts/PathInput.tsx";


export default function MoveElement() {

    const [currPath, setCurrPath] = useState("");
    const [toPath , setToPath] = useState("");
    const [name, setName] = useState("");

    const frm = document.querySelector('#form-selector');

    frm?.addEventListener('click', e => doSubmit(e))

    function doSubmit(e: any){
        e.preventDefault();
        const theData={
            currPath,
            toPath,
            name
        }
    }

    return(
        <div>
            <form id="form-selector">
                <NameInput
                    value={name}
                    onChange={setName}
                    placeholder="Enter name of file to be moved"
                    required={true}
                />
                <PathInput
                    value={currPath}
                    onChange={setCurrPath}
                    placeholder="/home/fromHere"
                    label={""}
                    required={false}
                />
                <PathInput
                    value={toPath}
                    onChange={setToPath}
                    placeholder="/home/toHere"
                    label={""}
                    required={false}
                />
                <button type="submit">Move Folder</button>
            </form>
        </div>
    )
}