export const validateForm = (data) => {
  let newErrors = {};

  if (!data.fullname.trim()) {
    newErrors.fullname = "Your name is Required";
  } else if (data.fullname.length < 4) {
    newErrors.fullname = "Your name must be atleast 4 characters";
  }

  if (!data.email.trim()) {
    newErrors.email = "Email is Required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    newErrors.email = "Invalid Email format";
  }

  if (!data.password) {
    newErrors.password = "Password is Required";
  } else if (!/^(?=.*[A-Z])(?=.*\d).{6,}$/.test(data.password)) {
    newErrors.password =
      "Password must contain 1 uppercase letter and 1 number";
  }

  if (!data.confirmPassword) {
    newErrors.confirmPassword = "Please confirm Your Password";
  } else if (data.password !== data.confirmPassword) {
    newErrors.confirmPassword = "Passwords do not match";
  }

  return newErrors;
};
