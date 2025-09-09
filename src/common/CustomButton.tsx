import React from "react";

interface Props {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "danger" | "success";
  disabled?: boolean;
  className?: string;
}

const CustomButton = ({
  label,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  className = "",
}: Props) => {
  const baseClass = "custom-button";
  const variantClass = variant ? `${baseClass}--${variant}` : "";
  const finalClassName = `${baseClass} ${variantClass} ${className}`.trim();

  return (
    <button
      type={type}
      onClick={onClick}
      className={finalClassName}
      disabled={disabled}
    >
      {label}
    </button>
  );
};

export default CustomButton;
