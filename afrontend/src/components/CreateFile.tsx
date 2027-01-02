import {useState} from "react";
import NameInput from "../inputParts/NameInput.tsx";
import PathInput from "../inputParts/PathInput.tsx";
import FormInput from "../inputParts/FormInput.tsx";
import {SubmitContent} from "../Services/api.ts";


export default function CreateFile() {
    const [name, setName] = useState("");
    const [path, setPath] = useState("");
    const [input, setInput] = useState("");

    const frm = document.querySelector('#formSelector');

    frm?.addEventListener('submit', e => doSubmit(e));

    async function doSubmit(e: any) {
        console.log(typeof e);
        e.preventDefault();
        const theData= {
            name,
            path,
            input
        }
        try{
            const res = await SubmitContent(theData, "CreateFile");
            console.log(res);
        } catch (error) {
            console.error(error);
            console.log("There was a fole error.");
        }
        // console.log(theData.name);
        // console.log(theData.path);
        // console.log(theData.input);
    }

    return(
        <div>
            <form id="formSelector">
                <NameInput
                    value={name}
                    onChange={setName}
                    placeholder="myNewFile.txt"
                    required={true}                />
                <PathInput
                    value={path}
                    onChange={setPath}
                    placeholder="/home/myHomeName"
                    label={"Add the path of the file where the new file should be created"}
                    required={true}
                />
                <FormInput
                    value={input}
                    onChange={setInput}
                    placeholder="Add text if desired"
                />
                <button type="submit"> Creat File</button>
            </form>
        </div>
    )
}