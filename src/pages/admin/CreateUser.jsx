
import axios from "axios";
import { useState } from "react";

export default function CreateUser() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    full_name: "",
    phone: "",
    role: "judge",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://127.0.0.1:8000/api/auth/create-user/",
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access")}`,
          },
        }
      );

      setMessage("User created successfully!");
      setFormData({
        username: "",
        password: "",
        full_name: "",
        phone: "",
        role: "judge",
      });
    } catch (err) {
      console.error(err.response?.data);
      setMessage(
        err.response?.data?.detail ||
        JSON.stringify(err.response?.data) ||
        "Failed to create user"
      );
    }
  };

  return (
    <div style={container}>
      <div style={header}>
        <div>
          <h1 style={title}>👥 Create Users</h1>
          <p style={subtitle}>
            Create and manage School Administrators and Judges
          </p>
        </div>

        <span style={badge}>Admin Only</span>
      </div>

      <div style={formCard}>
        <div style={formHeader}>
          <div style={iconBox}>👤</div>
          <div>
            <h2 style={formTitle}>Create New User</h2>
            <p style={formSubtitle}>
              Enter user details and assign a role
            </p>
          </div>
        </div>

        {message && (
          <div style={messageBox}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={grid}>
            <div style={field}>
              <label style={label}>Username</label>
              <input
                style={input}
                name="username"
                placeholder="Enter username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>

            <div style={field}>
              <label style={label}>Password</label>
              <input
                style={input}
                type="password"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div style={field}>
              <label style={label}>Full Name</label>
              <input
                style={input}
                name="full_name"
                placeholder="Enter full name"
                value={formData.full_name}
                onChange={handleChange}
                required
              />
            </div>

            <div style={field}>
              <label style={label}>Phone Number</label>
              <input
                style={input}
                type="tel"
                name="phone"
                placeholder="Enter phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div style={field}>
              <label style={label}>Select User Role</label>
              <select
                style={input}
                name="role"
                value={formData.role}
                onChange={handleChange}
              >
                <option value="judge">Judge</option>
                <option value="school_admin">School Admin</option>
              </select>
            </div>
          </div>

          <div style={buttonArea}>
            <button type="submit" style={button}>
              + Create User
            </button>
          </div>
        </form>
      </div>

      <div style={infoCard}>
        <h3 style={infoTitle}>Available User Roles</h3>

        <div style={roleGrid}>
          <div style={roleItem}>
            <span style={roleIcon}>🏫</span>
            <div>
              <strong>School Admin</strong>
              <p style={roleDesc}>
                Manages school-related activities.
              </p>
            </div>
          </div>

          <div style={roleItem}>
            <span style={roleIcon}>⚖️</span>
            <div>
              <strong>Judge</strong>
              <p style={roleDesc}>
                Evaluates student performances and scores.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const container = {
  minHeight: "calc(100vh - 160px)",
  padding: "40px",
  background: "#f1f5f9",
  fontFamily: "Arial, sans-serif",
  boxSizing: "border-box",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "15px",
  marginBottom: "30px",
};

const title = {
  color: "#172554",
  fontSize: "30px",
  margin: "0 0 10px",
};

const subtitle = {
  color: "#64748b",
  fontSize: "15px",
  margin: 0,
};

const badge = {
  background: "#dbeafe",
  color: "#1d4ed8",
  padding: "10px 20px",
  borderRadius: "25px",
  fontWeight: "bold",
  fontSize: "13px",
};

const formCard = {
  background: "#ffffff",
  padding: "32px",
  borderRadius: "16px",
  border: "1px solid #e2e8f0",
  boxShadow: "0 5px 18px rgba(15,23,42,0.05)",
  maxWidth: "950px",
};

const formHeader = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
  marginBottom: "28px",
};

const iconBox = {
  width: "55px",
  height: "55px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#dbeafe",
  borderRadius: "14px",
  fontSize: "26px",
};

const formTitle = {
  color: "#1e293b",
  fontSize: "21px",
  margin: "0 0 7px",
};

const formSubtitle = {
  color: "#64748b",
  fontSize: "14px",
  margin: 0,
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: "22px",
};

const field = {
  display: "flex",
  flexDirection: "column",
  gap: "9px",
};

const label = {
  color: "#334155",
  fontSize: "14px",
  fontWeight: "600",
};

const input = {
  width: "100%",
  height: "46px",
  padding: "0 13px",
  border: "1px solid #cbd5e1",
  borderRadius: "9px",
  background: "#f8fafc",
  color: "#1e293b",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};

const buttonArea = {
  marginTop: "28px",
};

const button = {
  padding: "13px 28px",
  background: "linear-gradient(135deg, #2563eb, #0d9488)",
  color: "#ffffff",
  border: "none",
  borderRadius: "9px",
  fontSize: "15px",
  fontWeight: "bold",
  cursor: "pointer",
};

const messageBox = {
  padding: "12px 15px",
  marginBottom: "22px",
  background: "#eff6ff",
  color: "#1d4ed8",
  borderRadius: "8px",
  fontSize: "14px",
};

const infoCard = {
  maxWidth: "950px",
  marginTop: "25px",
  padding: "25px 30px",
  background: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "14px",
};

const infoTitle = {
  color: "#1e293b",
  fontSize: "18px",
  marginTop: 0,
  marginBottom: "20px",
};

const roleGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
  gap: "20px",
};

const roleItem = {
  display: "flex",
  alignItems: "center",
  gap: "13px",
  padding: "15px",
  background: "#f8fafc",
  borderRadius: "10px",
};

const roleIcon = {
  fontSize: "27px",
};

const roleDesc = {
  color: "#64748b",
  fontSize: "13px",
  margin: "6px 0 0",
};
