export function Button({ children, className = '', variant = 'primary', ...props }) {
    const baseStyles = "px-4 py-2 rounded-lg font-medium transition-colors ";

    const variants = {
        primary: "bg-matsa-blue text-white text- hover:bg-blue-700",
        //secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
        danger: "bg-red-600 text-white hover:bg-red-700",
        //outline: "border border-gray-300 bg-transparent hover:bg-gray-50 text-gray-700"
    };

    const variantStyles = variants[variant] || variants.primary;

    return (
        <button
            className={`${baseStyles} ${variantStyles} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}