
function StyledCheckbox({ isInline,label,name,value,changeHandler }) {
  return (
    <div className="form-check">
      <input 
        className={`form-check-input
             border border-primary
            ${isInline}`}
            name={name} value={value} onChange={changeHandler}
        type="checkbox" style={{ scale: "1.2" }}
        checked={value}      
      />
      <label className="form-check-label" htmlFor="styledCheckbox">
        {label}
      </label>
    </div>
  );
}

export default StyledCheckbox;