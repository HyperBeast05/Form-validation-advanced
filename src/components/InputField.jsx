export function InputField({
  labelName,
  inputType,
  inputName,
  dataName,
  errorName,
  placeholder,
  onChange,
}) {
  return (
    <div className="my-2">
      <label className="form-label fw-semibold">{labelName} :</label>
      <input
        type={inputType}
        name={inputName}
        className={`form-control ${dataName && (errorName ? "is-invalid" : "is-valid")}`}
        placeholder={placeholder}
        value={dataName}
        onChange={onChange}
      />
      {errorName && <p className="text-danger">{errorName}</p>}
    </div>
  );
}
