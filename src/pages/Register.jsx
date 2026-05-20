import { useForm } from "../hooks/useForm";
import { validateForm } from "../utils/validators";
import { InputField } from "../components/InputField";

export function Register() {
  const {
    formData,
    errors,
    successMsg,
    loading,
    showPassword,
    setShowPassword,
    showConfPassword,
    setShowconfPassword,
    handleChange,
    handleSubmit,
  } = useForm(
    {
      fullname: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validateForm,
  );

  const isFormValid =
    formData.fullname &&
    formData.email &&
    formData.password &&
    formData.confirmPassword &&
    Object.keys(errors).length === 0;
  return (
    <div className="container my-4">
      <div className="form-container card p-3">
        <div className="fs-4 fw-semibold text-center">
          Advanced Form Validation App
        </div>
        {successMsg && <p className="alert alert-success">{successMsg}</p>}
        <form onSubmit={handleSubmit}>
          <InputField
            labelName={"Fullname"}
            inputType={"text"}
            inputName={"fullname"}
            dataName={formData.fullname}
            errorName={errors.fullname}
            placeholder={"Enter Your Name..."}
            value={formData.fullname}
            onChange={handleChange}
          />
          <InputField
            labelName={"Email"}
            inputType={"email"}
            inputName={"email"}
            dataName={formData.email}
            errorName={errors.email}
            placeholder={"Enter Your Mail ID..."}
            value={formData.email}
            onChange={handleChange}
          />
          <InputField
            labelName={"Password"}
            inputType={showPassword ? "text" : "password"}
            inputName={"password"}
            dataName={formData.password}
            errorName={errors.password}
            placeholder={"Enter Your Password..."}
            value={formData.password}
            onChange={handleChange}
          />
          <div>
            <button
              className="btn btn-secondary"
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <InputField
            labelName={"Confirm Password"}
            inputType={showConfPassword ? "text" : "password"}
            inputName={"confirmPassword"}
            dataName={formData.confirmPassword}
            errorName={errors.confirmPassword}
            placeholder={"Please confirm your Password..."}
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          <div>
            <button
              className="btn btn-secondary"
              type="button"
              onClick={() => setShowconfPassword((prev) => !prev)}
            >
              {showConfPassword ? "Hide" : "Show"}
            </button>
          </div>
          <div>
            <button
              className="btn btn-primary w-100 my-2"
              disabled={loading || !isFormValid}
            >
              {loading ? (
                <>
                  <i className="spinner-border spinner-border-sm"></i>
                  {""}Registering...
                </>
              ) : (
                "Register"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
