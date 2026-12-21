
import axios from "axios";
import { useState } from "react";

export default function CreateSchool() {
  const [data, setData] = useState({ name: "", city: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(
      "http://127.0.0.1:8000/api/admin/schools/",
      data,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("access")}`,
        },
      }
    );

    alert("School Created");
  };

  return (
    <div
      style={{
        padding: "40px",
        minHeight: "300px",
        backgroundColor: "#f8fafc",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "650px",
          margin: "20px auto",
          padding: "30px",
          backgroundColor: "#ffffff",
          borderRadius: "10px",
          boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            color: "#111827",
            marginBottom: "25px",
            fontSize: "26px",
          }}
        >
          🏫 Create School
        </h2>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <input
            placeholder="School Name"
            onChange={(e) => setData({ ...data, name: e.target.value })}
            required
            style={{
              padding: "13px",
              border: "1px solid #cbd5e1",
              borderRadius: "6px",
              fontSize: "15px",
              width: "100%",
              boxSizing: "border-box",
            }}
          />

          <input
            placeholder="City"
            onChange={(e) => setData({ ...data, city: e.target.value })}
            required
            style={{
              padding: "13px",
              border: "1px solid #cbd5e1",
              borderRadius: "6px",
              fontSize: "15px",
              width: "100%",
              boxSizing: "border-box",
            }}
          />

          <button
            type="submit"
            style={{
              padding: "13px",
              backgroundColor: "#111827",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Create
          </button>
        </form>
      </div>
    </div>
  );
}
