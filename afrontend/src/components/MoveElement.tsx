import {useState} from "react";
import NameInput from "../inputParts/NameInput.tsx";
import PathInput from "../inputParts/PathInput.tsx";
import {SubmitContent} from "../Services/api.ts";


export default function MoveElement() {

    const [currPath, setCurrPath] = useState("");
    const [toPath , setToPath] = useState("");
    const [name, setName] = useState("");

    const frm = document.querySelector('#form-selector');

    frm?.addEventListener('click', e => doSubmit(e))

    async function doSubmit(e: any){
        e.preventDefault();
        const theData={
            currPath,
            toPath,
            name
        }
        try {
            const res = await SubmitContent(theData, "MoveElement");
            console.log(res);
        } catch (error) {
            console.error(error);
            console.log("There was a move error");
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