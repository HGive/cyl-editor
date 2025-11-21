import React from "react";

const Radio = ({ options, name, selectedValue, register}) => {
    return (
        <div className="enter-index-input radio-group">
            {options.map((option) => (
                <label key={option.value} className="cp radio-group-item">
                    <input
                        type="radio"
                        name={name}
                        value={option.value}
                        checked={selectedValue === option.value}
                        className="radio-group-item-radio"
                        {...register}
                    />
                    <span>{option.label}</span>
                </label>
            ))}
        </div>
    );
};

export default Radio;