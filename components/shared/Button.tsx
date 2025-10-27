import { ReactNode } from "react";


const Button = ({
    children,
    className
}: {
    children: ReactNode;
    className?: string;
}) => {
    return (
        <button className={`p-2 rounded-lg border hover:shadow duration-300 border-gray-300 cursor-pointer ${className}`}>
            {children}
        </button>
    )
}

export default Button; 