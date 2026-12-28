import {useState} from "react";


export default function PathInput({
    label="DirectoryPath",
    value,
    onChange,
    placeholder="/home/exampleOwner",
    required=true
                                  }) {

    return(
        <div>
            <label> {label} \n </label>
            <input
                type="text"
                value ={ value }
                onChange={e => onChange(e.target.value)}
                placeholder={ placeholder }
                required = { required }
            />
        </div>
    );
}