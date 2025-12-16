import Select from "react-select";
import React from "react";

const option1 = [
  { value: "Item1", label: "Item1" },
  { value: "Item1", label: "Item1" },
  { value: "Item1", label: "Item1" },
];

const customStyles = {
  control: (base, state) => ({
    ...base,
    width: "102px", // 👈 smaller width
    minHeight: "32px", // 👈 smaller height
    height: "32px",
    borderRadius: "9999px", // fully rounded
    borderColor: state.isFocused ? "#3b82f6" : "#d1d5db",
    padding: "0 6px", // 👈 reduce padding
    fontSize: "14px", // 👈 smaller text
    boxShadow: state.isFocused ? "0 0 0 1px #3b82f6" : "none",
    backgroundColor: "white",

    "&:hover": {
      borderColor: "#3b82f6",
      backgroundColor: "blue",
    },
  }),

  placeholder: (base, state) => ({
    ...base,
    color: state.isFocused || state.selectProps.menuIsOpen ? "white" : "black",
    fontSize: "14px", // 👈 smaller placeholder
    transition: "color 0.2s ease",
  }),

  dropdownIndicator: (base) => ({
    ...base,
    color: "black", // 👈 arrow icon black
    padding: "0 6px", // 👈 shrink arrow spacing
    "& svg": {
      width: "16px", // 👈 smaller arrow
      height: "16px",
    },
    "&:hover": {
      color: "black",
    },
  }),

  indicatorSeparator: () => ({
    display: "none",
  }),

  valueContainer: (base) => ({
    ...base,
    padding: "0 4px", // 👈 reduce inner spacing
  }),

  input: (base) => ({
    ...base,
    margin: 0,
    padding: 0,
  }),

  singleValue: (base) => ({
    ...base,
    color: "black", // selected text color
    fontSize: "14px", // 👈 match smaller size
  }),

  option: (base, state) => ({
    ...base,
    fontSize: "14px", // smaller dropdown items
    padding: "8px 10px",
    backgroundColor: state.isSelected
      ? "#3b82f6"
      : state.isFocused
      ? "#eff6ff"
      : "white",
    color: state.isSelected ? "white" : "black",
  }),

  menu: (base) => ({
    ...base,
    borderRadius: "12px",
    marginTop: 6,
  }),
};

const customStyles2 = {
  control: (base, state) => ({
    ...base,
    width: "150px", // 👈 smaller width
    minHeight: "32px", // 👈 smaller height
    height: "32px",
    borderRadius: "9999px", // fully rounded
    borderColor: state.isFocused ? "#3b82f6" : "#d1d5db",
    padding: "0 6px", // 👈 reduce padding
    fontSize: "14px", // 👈 smaller text
    boxShadow: state.isFocused ? "0 0 0 1px #3b82f6" : "none",
    backgroundColor: "white",

    "&:hover": {
      borderColor: "#3b82f6",
      backgroundColor: "blue",
    },
  }),

  placeholder: (base, state) => ({
    ...base,
    color: state.isFocused || state.selectProps.menuIsOpen ? "white" : "black",
    fontSize: "14px", // 👈 smaller placeholder
    transition: "color 0.2s ease",
  }),

  dropdownIndicator: (base) => ({
    ...base,
    color: "black", // 👈 arrow icon black
    padding: "0 6px", // 👈 shrink arrow spacing
    "& svg": {
      width: "16px", // 👈 smaller arrow
      height: "16px",
    },
    "&:hover": {
      color: "black",
    },
  }),

  indicatorSeparator: () => ({
    display: "none",
  }),

  valueContainer: (base) => ({
    ...base,
    padding: "0 4px", // 👈 reduce inner spacing
  }),

  input: (base) => ({
    ...base,
    margin: 0,
    padding: 0,
  }),

  singleValue: (base) => ({
    ...base,
    color: "black", // selected text color
    fontSize: "14px", // 👈 match smaller size
  }),

  option: (base, state) => ({
    ...base,
    fontSize: "14px", // smaller dropdown items
    padding: "8px 10px",
    backgroundColor: state.isSelected
      ? "#3b82f6"
      : state.isFocused
      ? "#eff6ff"
      : "white",
    color: state.isSelected ? "white" : "black",
  }),

  menu: (base) => ({
    ...base,
    borderRadius: "12px",
    marginTop: 6,
  }),
};

const customStyles3 = {
  control: (base, state) => ({
    ...base,
    width: "160px", // 👈 smaller width
    minHeight: "32px", // 👈 smaller height
    height: "32px",
    borderRadius: "9999px", // fully rounded
    borderColor: state.isFocused ? "#3b82f6" : "#d1d5db",
    padding: "0 6px", // 👈 reduce padding
    fontSize: "14px", // 👈 smaller text
    boxShadow: state.isFocused ? "0 0 0 1px #3b82f6" : "none",
    backgroundColor: "white",

    "&:hover": {
      borderColor: "#3b82f6",
      backgroundColor: "blue",
    },
  }),

  placeholder: (base, state) => ({
    ...base,
    color: state.isFocused || state.selectProps.menuIsOpen ? "white" : "black",
    fontSize: "14px", // 👈 smaller placeholder
    transition: "color 0.2s ease",
  }),

  dropdownIndicator: (base) => ({
    ...base,
    color: "black", // 👈 arrow icon black
    padding: "0 6px", // 👈 shrink arrow spacing
    "& svg": {
      width: "16px", // 👈 smaller arrow
      height: "16px",
    },
    "&:hover": {
      color: "white",
    },
  }),

  indicatorSeparator: () => ({
    display: "none",
  }),

  valueContainer: (base) => ({
    ...base,
    padding: "0 4px", // 👈 reduce inner spacing
  }),

  input: (base) => ({
    ...base,
    margin: 0,
    padding: 0,
  }),

  singleValue: (base) => ({
    ...base,
    color: "black", // selected text color
    fontSize: "14px", // 👈 match smaller size
  }),

  option: (base, state) => ({
    ...base,
    fontSize: "14px", // smaller dropdown items
    padding: "8px 10px",
    backgroundColor: state.isSelected
      ? "#3b82f6"
      : state.isFocused
      ? "#eff6ff"
      : "white",
    color: state.isSelected ? "white" : "black",
  }),

  menu: (base) => ({
    ...base,
    borderRadius: "12px",
    marginTop: 6,
  }),
};

const option2 = [
  { value: "Item2", label: "Item2" },
  { value: "Item2", label: "Item2" },
  { value: "Item2", label: "Item2" },
];

const option3 = [
  { value: "Electric Fan", label: "Electric Fan" },
  { value: "Air Purifier", label: "Air Purifier" },
  { value: "Humidifier", label: "Humidifier" },
];

const option4 = [
  { value: "T-shirts", label: "T-shirts" },
  { value: "Hoodies", label: "Hoodies" },
  { value: "Trousers", label: "Trousers" },
  { value: "Blouse", label: "Blouse" },
];

const option5 = [
  { value: "Tablets", label: "Tablets" },
  { value: "Laptops", label: "Hoodies" },
  { value: "Printers", label: "Printers" },
  { value: "Mice", label: "Mice" },
];

function SelectDropdown() {
  return (
    <div className="flex gap-5">
      <Select placeholder="Grociries" options={option1} styles={customStyles} />

      <Select
        placeholder="Premium Fruits"
        options={option2}
        styles={customStyles2}
      />

      <Select
        placeholder="Home & Kitchen"
        options={option3}
        styles={customStyles3}
      />

      <Select placeholder="Fashion" options={option4} styles={customStyles} />

      <Select
        placeholder="Electronics"
        options={option5}
        styles={customStyles2}
      />

      <Select placeholder="Fashion" options={option4} styles={customStyles} />

      <Select
        placeholder="Home & Kitchen"
        options={option3}
        styles={customStyles3}
      />

      <Select placeholder="Fashion" options={option4} styles={customStyles} />

      <Select
        placeholder="Electronics"
        options={option5}
        styles={customStyles2}
      />
    </div>
  );
}

export default SelectDropdown;
