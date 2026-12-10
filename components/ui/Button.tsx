
import { ReactNode } from "react";

interface ButtonProps {
    children: ReactNode;
    onClick?: () => void;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    className?: string;
}

export default function Button({
    children,
    onClick,
    type = "button",
    disabled = false,
    className = "",
}: ButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`bg-[#0d6efd] text-[#1f2933] px-5 py-2.5 rounded-[100px] font-semibold tracking-wide cursor-pointer
                 transition-all duration-300
                  ${className}`}
        >
            {children}
        </button>
    );
}
