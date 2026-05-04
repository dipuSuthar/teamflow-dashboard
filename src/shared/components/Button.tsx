

type ButtonVariant = "primary" | "secondary" | "outline";
type ButtonProps = {
    label: string;
    onClick?: () => void;
    variant?: ButtonVariant;
    disabled?: boolean;
    loading?: boolean;
    className?: string;
};
export const Button = ({
    label,
    onClick,
    variant = "primary",
    disabled = false,
    loading = false,
    className = "",
}:
    ButtonProps) => {
    const baseStyle = "px-4 py-2 rounded text-sm font-medium transition-all";
    const variants: Record<ButtonVariant, string> = {
        primary: "bg-blue-500 text-white hover:bg-blue-600",
        secondary: "bg-gray-200 text-black hover:bg-gray-300",
        outline: "border border-gray-400 text-black hover:bg-gray-100",
    };
    return (
        <button onClick={onClick} disabled={disabled || loading}
            className={`${baseStyle} ${variants[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : ""
                } ${className}`}
        >
            {loading ? "Loading..." : label}
        </button>
    )
}