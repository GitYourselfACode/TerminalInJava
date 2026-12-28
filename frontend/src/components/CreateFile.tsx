import {useState} from "react";
import NameInput from "../inputParts/NameInput.tsx";
import PathInput from "../inputParts/PathInput.tsx";
import FormInput from "../inputParts/FormInput.tsx";


export default function CreateFile() {
    const [name, setName] = useState("");
    const [path, setPath] = useState("");
    const [input, setInput] = useState("");

    function doSubmit(e) {
        e.preventDefault();
        const theData= {
            name,
            path,
            input
        }
    }

    return(
        <div>
            <form>
                <NameInput
                    value={name}
                    onChange={setName}
                    placeholder="myNewFile.txt"
                />
                <PathInput
                    value={path}
                    onChange={setPath}
                    placeholder="/home/myHomeName"
                />
                <FormInput
                    value={input}
                    onChange={setInput}
                    placeholder="Add text if desired"
                />
            </form>
        </div>
    )
}