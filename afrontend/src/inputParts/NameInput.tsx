interface NameInputProps{
    label? : string;
    value : string;
    onChange : (value : string) => void;
    placeholder : string;
    required : boolean;
}

function NameInput({
    label = "Name",
    value,
    onChange,
    placeholder,
    required = true

                                  } : NameInputProps) {

    return (
        <div>
            <label> {label} </label>
            <input
                type="text"
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder}
                required={required}
            />
        </div>
    );
}
export default NameInput