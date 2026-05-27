function InputField({ label, placeholder, isSelect = false }) {
  return (
    <div className="input-group">
      <label>
{label.includes("(Optional)") ? (
<>
{label.replace("(Optional)", "")}

<span className="optional-text">
(Optional)
</span>
</>
) : (
label
)}
</label>

      {isSelect ? (
        <select>
          <option>{placeholder}</option>
        </select>
      ) : (
        <input type="text" placeholder={placeholder} />
      )}
    </div>
  );
}

export default InputField;
