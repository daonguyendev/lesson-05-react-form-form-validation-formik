import React from "react";
import { useState } from "react";
import "../assets/css/LoginForm.css";

function LoginForm() {
  const [user, setUser] = useState({});
  const MESSAGE_ERROR = {
    email: "Email error",
    password: "Password error",
  };
  const REGEX = {
    email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@])[A-Za-z\d@$!%*?&]{8,}$/,
  };

  const handleChange = (e) => {
    console.log(e.target.name); //"email"
    console.log(e.target.value); //"a"
    console.log(REGEX[e.target.name]); //"/^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/"
    console.log(REGEX[e.target.name].test(e.target.value)); //false
    console.log(MESSAGE_ERROR[e.target.name]); //"Email error"

    let error = REGEX[e.target.name].test(e.target.value)
      ? ""
      : MESSAGE_ERROR[e.target.name];
    console.log(error);

    setUser({
      ...user,
      [e.target.name]: { value: e.target.value, error: error },
    });
  };

  const handleSubmit = () => {
    const isFilled =
      user.email && user.email.value && user.password && user.password.value;
    const isError = isFilled && (user.email.error || user.password.error);
    alert(
      isFilled && !isError
        ? "Login successfully!"
        : "Please fill in valid values for all of fields!"
    );
  };

  return (
    <>
      <h2>Login Form</h2>
      <form>
        <div
          className={`custom-input ${
            user.email && user.email.error && "custom-input-error"
          }`}
        >
          <label htmlFor="email">Email </label>
          <input
            type="text"
            name="email"
            id="email"
            value={(user.email && user.email.value) || ""}
            onChange={handleChange}
            placeholder="Enter your email"
          />
          {user.email && user.email.error && (
            <p className="error">Invalid Email</p>
          )}
        </div>

        <div
          className={`custom-input ${
            user.password && user.password.error && "custom-input-error"
          }`}
        >
          <label htmlFor="password">Password </label>
          <input
            type="password"
            name="password"
            id="password"
            value={(user.password && user.password.value) || ""}
            onChange={handleChange}
            placeholder="Enter your password"
          />
          {user.password && user.password.error && (
            <p className="error">Invalid Password</p>
          )}
        </div>
        <input type="button" onClick={handleSubmit} value={"Login"} />
      </form>
    </>
  );
}

export default LoginForm;
