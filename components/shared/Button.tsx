import { ReactNode } from "react";


const Button = ({
    children,
    className
}: {
    children: ReactNode;
    className?: string;
}) => {
    return (
        <button className={`p-2 rounded-lg border  border-gray-300 ${className}`}>
            {children}
        </button>
    )
}

export default Button; 