import { useState } from "react";
import CreateFile from "./CreateFile";
import CreateFolder from "./CreateFolder.tsx";
import MoveElement from "./MoveElement";

export default function DisplayDecider(){
    const [display, setDisplay] = useState("file");

    return(
        <div className="display-decision">
            <h2>Choose Operation</h2>
            <div className="switch-input">
                <button className={display === "file" ? "active" : "inactive"}
                onClick={() => setDisplay("file")}
                > Create File </button>
                <button className={display === "folder" ? "active" : "inactive"}
                onClick={() => setDisplay("folder")}
                > Create Folder </button>
                <button className={display === "move" ? "active" : "inactive"}
                onClick={() => setDisplay("move")}
                > Move File/Folder </button>
            </div>

            <div className="input-content">
                {display === "file" && <CreateFile />}
                {display === "folder" && <CreateFolder />}
                {display === "move" && <MoveElement />}
            </div>
        </div>
    )
}