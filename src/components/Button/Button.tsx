import "./Button.css";

type ButtonProps = {
  label: string;
  onClick: () => void;
  variant?: "default" | "operator" | "action" | "equal";
};

export function Button({
  label,
  onClick,
  variant = "default",
}: ButtonProps) {
  return (
    <button className={`calc-button ${variant}`} onClick={onClick}>
      {label}
    </button>
  );
}