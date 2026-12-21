
import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api/admin/schools/";

const emptyForm = {
  name: "",
  school_code: "",
  board: "",
  city: "",
  state: "",
  country: "",
  principal_name: "",
  contact_email: "",
  contact_phone: "",
  established_year: "",
};

const SchoolList = () => {
  const [schools, setSchools] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  const headers = {
    Authorization: `Bearer ${localStorage.getItem("access")}`,
    "Content-Type": "application/json",
  };

  // FETCH
  const fetchSchools = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL, { headers });
      setSchools(res.data);
    } catch (err) {
      console.error(err.response?.data || err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchools();
  }, []);

  // ADD / UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await axios.put(`${API_URL}${editId}/`, formData, { headers });
      } else {
        await axios.post(API_URL, formData, { headers });
      }

      setFormData(emptyForm);
      setEditId(null);
      fetchSchools();
    } catch (err) {
      console.error("Save error:", err.response?.data || err);
      alert("All fields are required");
    }
  };

  // EDIT
  const handleEdit = (s) => {
    setFormData({
      name: s.name || "",
      school_code: s.school_code || "",
      board: s.board || "",
      city: s.city || "",
      state: s.state || "",
      country: s.country || "",
      principal_name: s.principal_name || "",
      contact_email: s.contact_email || "",
      contact_phone: s.contact_phone || "",
      established_year: s.established_year || "",
    });
    setEditId(s.id);
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this school?")) return;
    await axios.delete(`${API_URL}${id}/`, { headers });
    fetchSchools();
  };

  return (
    <div
      style={{
        padding: "30px",
        backgroundColor: "#f8fafc",
        minHeight: "100vh",
        boxSizing: "border-box",
      }}
    >
      <h2
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          color: "#111827",
          marginBottom: "25px",
        }}
      >
        🏫 Schools Management
      </h2>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "25px",
          alignItems: "center",
        }}
      >
        {[
          ["School Name", "name"],
          ["School Code", "school_code"],
          ["Board", "board"],
          ["City", "city"],
          ["State", "state"],
          ["Country", "country"],
          ["Principal Name", "principal_name"],
          ["Contact Email", "contact_email"],
          ["Contact Phone", "contact_phone"],
          ["Established Year", "established_year"],
        ].map(([label, key]) => (
          <input
            key={key}
            placeholder={label}
            value={formData[key]}
            onChange={(e) =>
              setFormData({ ...formData, [key]: e.target.value })
            }
            required
            style={{
              width: "195px",
              height: "42px",
              padding: "10px",
              border: "1px solid #cbd5e1",
              borderRadius: "5px",
              fontSize: "15px",
              boxSizing: "border-box",
              outline: "none",
            }}
          />
        ))}

        <button
          type="submit"
          style={{
            padding: "12px 22px",
            backgroundColor: editId ? "#16a34a" : "#2563eb",
            color: "#ffffff",
            border: "none",
            borderRadius: "7px",
            fontSize: "15px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {editId ? "Update School" : "Add School"}
        </button>

        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setFormData(emptyForm);
            }}
            style={{
              padding: "12px 22px",
              backgroundColor: "#64748b",
              color: "#ffffff",
              border: "none",
              borderRadius: "7px",
              fontSize: "15px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        )}
      </form>

      {/* TABLE */}
      <div
        style={{
          width: "100%",
          overflowX: "auto",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left",
          }}
        >
          <thead style={{ backgroundColor: "#e2e8f0" }}>
            <tr>
              {["Name", "City", "Board", "Actions"].map((heading) => (
                <th
                  key={heading}
                  style={{
                    padding: "14px",
                    borderBottom: "1px solid #cbd5e1",
                    color: "#1e293b",
                    fontSize: "15px",
                    fontWeight: "bold",
                  }}
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", padding: "20px" }}>
                  Loading...
                </td>
              </tr>
            ) : schools.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  style={{
                    textAlign: "center",
                    padding: "20px",
                    color: "#64748b",
                  }}
                >
                  No schools found
                </td>
              </tr>
            ) : (
              schools.map((s) => (
                <tr key={s.id}>
                  <td style={{ padding: "13px", borderBottom: "1px solid #e2e8f0" }}>
                    {s.name}
                  </td>
                  <td style={{ padding: "13px", borderBottom: "1px solid #e2e8f0" }}>
                    {s.city}
                  </td>
                  <td style={{ padding: "13px", borderBottom: "1px solid #e2e8f0" }}>
                    {s.board}
                  </td>
                  <td
                    style={{
                      padding: "13px",
                      borderBottom: "1px solid #e2e8f0",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <button
                      onClick={() => handleEdit(s)}
                      style={{
                        padding: "9px 18px",
                        backgroundColor: "#2563eb",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                        marginRight: "8px",
                      }}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(s.id)}
                      style={{
                        padding: "9px 18px",
                        backgroundColor: "#dc2626",
                        color: "#ffffff",
                        border: "none",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SchoolList;
