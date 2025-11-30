const Button = ({ children, callback, className, type = "button" }) => {
    return (
        <button
            type={type}
            onClick={callback ?? (() => {})}
            className={`bg-red border-1 px-3 rounded-md cursor-pointer hover:bg-red-500 hover:text-white hover:border-main ${className ?? ''}`}
        >
            {children}
        </button>
    );
};

export default Button;
