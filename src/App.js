import React, { useState } from "react";
import "./emp.css";

function EmployeeRegistration() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    dob: "",
    address: "",
    department: "",
    profileImage: ""
  });


  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, profileImage: reader.result });
      };
      reader.readAsDataURL(files[0]);
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert("Please fill all required fields!");
      return;
    }
    console.log("Form Submitted:", formData);
    alert("Form submitted successfully!");
  };

  return (
    
    <div className="form-container">
      <h2>Employee Registration</h2>
      <form onSubmit={handleSubmit}>
        <label>Full Name:</label>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
        <br /><br />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br /><br />

        <label>Phone Number:</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <br /><br />

        <label>Gender:</label>
        <div className="radio-group">
          <label>
        
        <input
          type="radio"
          name="gender"
          value="Male"
          onChange={handleChange}
        /> Male
        <input
          type="radio"
          name="gender"
          value="Female"
          onChange={handleChange}
        /> Female
        <input
          type="radio"
          name="gender"
          value="Other"
          onChange={handleChange}
        /> Other
        
        </label>
        </div>
        <br /><br />

        <label>Date of Birth:</label>
        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          required
        />
        <br /><br />

        <label>Address:</label>
        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          required
        />
        <br /><br />

        <label>Department:</label>
        <select
          name="department"
          value={formData.department}
          onChange={handleChange}
          required
        >
          <option value="">Select Department</option>
          <option value="HR">HR</option>
          <option value="Engineering">Engineering</option>
          <option value="Marketing">Marketing</option>
          <option value="Finance">Finance</option>
        </select>
        <br /><br />

        <label>Profile Image:</label>
        <input
          type="file"
          accept="image/*"
          name="profileImage"
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default EmployeeRegistration;
