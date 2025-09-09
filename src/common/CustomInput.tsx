import React from "react";

interface Props {
  label: string;
  name: string;
  type?: string;
  step?: string;
  register: any;
  error?: string;
  validation?: object;
}

const CustomInput = ({
  label,
  name,
  type = "text",
  step,
  register,
  error,
  validation = {},
}:Props) => (
  <label>
    {label}
    <input type={type} step={step} {...register(name, validation)} />
    {error && <p className="error">{error}</p>}
  </label>
);

export default CustomInput;
