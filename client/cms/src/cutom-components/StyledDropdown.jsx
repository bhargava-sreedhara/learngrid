
export default function StyledDropdown({ dropdownLabel = "A Value",optionObjectsArr = [],name,value,changeHandler}) {
  return (
    <div className="mb-3">
      <label htmlFor="styledSelect" className="form-label">
        Choose {dropdownLabel}
      </label>
      <select 
        className="form-select border border-primary"
        name={name} value={value} onChange={changeHandler}>
        <option value="" disabled hidden>Select from the list...</option>
        {
          optionObjectsArr.map((optionObj,index)=>(
            <option key={index} value={optionObj.value}>{optionObj.label}</option>
          ))
        }
      </select>
    </div>
  );
};
