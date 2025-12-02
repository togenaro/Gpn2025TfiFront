import { forwardRef } from 'react';

export const Input = forwardRef(({ className = '', error, ...props }, ref) => {
    const baseStyles = "w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent transition-all";
    const borderStyles = error ? "border-red-500" : "border-gray-300";

    return (
        <div className="w-full">
            <input
                ref={ref}
                className={`${baseStyles} ${borderStyles} ${className}`}
                {...props}
            />
            {error && <span className="text-xs text-red-500 mt-1 ml-1">{error}</span>}
        </div>
    );
});

Input.displayName = 'Input';
