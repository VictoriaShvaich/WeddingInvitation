
import React from "react";
import "./CustomRadio.css";

const CustomRadio = ({ options, name, value, onChange }) => {
  return (
    <div className="custom-radio-group">
      {options.map((option) => (
        <label
          key={option.value}
          className={`checkout ${
            value === option.value ? "selected" : ""
          }`}
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={onChange}
            className="hidden-radio"
          />

          {option.label}
        </label>
      ))}
    </div>
  );
};

export default CustomRadio;
