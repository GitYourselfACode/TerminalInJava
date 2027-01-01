interface FormInputProps{
    label?: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}
function FormInput({
    label = "Content for file, not mandatory",
    value,
    onChange,
    placeholder
                   }: FormInputProps) {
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
    );
}
export default FormInput;