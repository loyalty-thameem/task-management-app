
import React from "react";

interface Props {
  label: string;
  name: string;
  options: string[];
  register?: any;
  error?: string;
  validation?: object;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const CustomSelect = ({
  label,
  name,
  options,
  register,
  error,
  validation = {},
  value,
  onChange,
}: Props) => (
  <label>
    {label}
    <select
      {...(register ? register(name, validation) : {})}
      value={value}
      onChange={onChange}
    >
      <option value="">Select {label.toLowerCase()}</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
    {error && <span className="error">{error}</span>}
  </label>
);

export default CustomSelect;

