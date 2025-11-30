const FormField = ({ field, value, onChange, options = [] }) => {
    const { type, name, label, placeholder } = field;

    return (
        <label className="block w-full text-red-700/50">
            {label}

            {type === "text" && (
                <input
                    type="text"
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="w-full p-3 border border-gray-300 rounded-md mt-2 mb-4 resize-y"
                />
            )}

            {type === "textarea" && (
                <textarea
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    className="w-full p-3 border border-gray-300 rounded-md mt-2 mb-4 h-52 resize-y"
                />
            )}

            {type === "select" && (
                <select
                    name={name}
                    value={value}
                    onChange={onChange}
                    className="w-full p-3 border border-gray-300 rounded-md mt-2 mb-4"
                >
                    {options.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
            )}
        </label>
    );
};

export default FormField;
