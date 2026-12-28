

export default function FormInput({
    label="Content for file (not mandatory)",
    value,
    onChange,
    placeholder
                                  }){
    return (
        <div>
            <label>{label}</label>
            <textarea
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder}
                rows={10}
            />
        </div>
    )
}