import { useEffect, useState } from "react";

export const useForm = (initialValues, validate) => {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfPassword, setShowconfPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    const updateData = {
      ...formData,
      [name]: value,
    };
    setFormData(updateData);
    setErrors(validate(updateData));
  };

  const delay = (ms) => {
    return new Promise((resolve) => setTimeout(resolve, ms));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setLoading(true);
      await delay(2000);
      localStorage.setItem("userData", JSON.stringify(formData));
      setSuccessMsg("Registration Successful");
      setFormData({
        fullname: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      setErrors({});
    }
    setLoading(false);
    await delay(2000);
    setSuccessMsg("");
  };

  return {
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
  };
};
