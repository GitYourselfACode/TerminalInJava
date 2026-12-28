

export default function NameInput({
    label = "Name",
    value,
    onChange,
    placeholder,
    required = true

                                  }) {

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