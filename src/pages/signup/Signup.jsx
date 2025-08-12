
import React, { useState } from "react";
import axios from "axios";
import { useElearningWebContext } from "../../context/ElearningWebContext";

function Signup() {
  // مدیریت state های فرم
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    password: "",
  });

  // مدیریت تغییرات ورودی‌های فرم
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
 const {handleSignup}=useElearningWebContext();

  return (
    <div style={styles.container}>
      <h2>صفحه ثبت نام</h2>
      <form  style={styles.form}>
        {/* نام کامل */}
        <label>
          نام کامل:
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </label>

        {/* نام کاربری */}
        <label>
          نام کاربری:
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </label>

        {/* رمز عبور */}
        <label>
          رمز عبور:
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            style={styles.input}
          />
        </label>


        {/* دکمه ثبت */}
        <button type="submit"  onClick={()=>handleSignup(formData.fullName,formData.username,formData.password)}  style={styles.button}>
          ثبت‌نام
        </button>
      </form>
    </div>
  );
}

export default Signup;

// استایل‌های ساده
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    backgroundColor: "#f9f9f9",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    width: "300px",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    backgroundColor: "#fff",
  },
  input: {
    marginBottom: "15px",
    padding: "10px",
    fontSize: "16px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },
  fieldset: {
    marginBottom: "15px",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "4px",
  },
  button: {
    padding: "10px",
    fontSize: "16px",
    color: "#fff",
    backgroundColor: "#007bff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
