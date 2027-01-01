interface PathInputProps{
    label : string;
    value : string;
    onChange : (value : string) => void;
    placeholder : string;
    required : boolean;
}
function PathInput({
    label="DirectoryPath",
    value,
    onChange,
    placeholder="/home/exampleOwner",
    required=true
                                  } : PathInputProps) {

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
export default PathInput