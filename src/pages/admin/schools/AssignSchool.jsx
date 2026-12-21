
import { useEffect, useState } from "react";
import axios from "axios";

const AssignSchool = () => {
  const [schools, setSchools] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [schoolId, setSchoolId] = useState("");
  const [adminId, setAdminId] = useState("");
  const [loading, setLoading] = useState(false);

  const headers = {
    Authorization: `Bearer ${localStorage.getItem("access")}`,
    "Content-Type": "application/json",
  };

  // Fetch schools
  const fetchSchools = async () => {
    const res = await axios.get(
      "http://127.0.0.1:8000/api/admin/schools/",
      { headers }
    );
    setSchools(res.data);
  };

  // Fetch school admins
  const fetchAdmins = async () => {
    const res = await axios.get(
      "http://127.0.0.1:8000/api/auth/admin/school-admins/",
      { headers }
    );
    setAdmins(res.data);
  };

  useEffect(() => {
    fetchSchools();
    fetchAdmins();
  }, []);

  // Assign school admin
  const handleAssign = async (e) => {
    e.preventDefault();

    if (!schoolId || !adminId) {
      alert("Select school and admin");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        "http://127.0.0.1:8000/api/admin/school-admins/",
        {
          school: schoolId,
          user: adminId,
        },
        { headers }
      );

      alert("School Admin assigned successfully");

      setSchoolId("");
      setAdminId("");

      // Refresh admin list
      fetchAdmins();
    } catch (err) {
      alert(
        err.response?.data?.detail ||
          "Assignment failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        
        padding: "40px 30px",
        backgroundColor: "#f8fafc",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "20px auto",
          padding: "30px",
          backgroundColor: "#ffffff",
          borderRadius: "10px",
          boxShadow: "0 3px 15px rgba(0,0,0,0.08)",
        }}
      >
        <h2
          style={{
            fontSize: "26px",
            fontWeight: "bold",
            color: "#111827",
            marginBottom: "28px",
          }}
        >
          🏫 Assign School Admin
        </h2>

        <form
          onSubmit={handleAssign}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "22px",
          }}
        >
          {/* SCHOOL SELECT */}
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "9px",
                fontWeight: "600",
                color: "#334155",
                fontSize: "15px",
              }}
            >
              School
            </label>

            <select
              value={schoolId}
              onChange={(e) => setSchoolId(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "13px",
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
                fontSize: "15px",
                backgroundColor: "#ffffff",
                color: "#334155",
                outline: "none",
                boxSizing: "border-box",
              }}
            >
              <option value="">-- Select School --</option>

              {schools.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* ADMIN SELECT */}
          <div>
            <label
              style={{
                display: "block",
                marginBottom: "9px",
                fontWeight: "600",
                color: "#334155",
                fontSize: "15px",
              }}
            >
              School Admin
            </label>

            <select
              value={adminId}
              onChange={(e) => setAdminId(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "13px",
                border: "1px solid #cbd5e1",
                borderRadius: "6px",
                fontSize: "15px",
                backgroundColor: "#ffffff",
                color: "#334155",
                outline: "none",
                boxSizing: "border-box",
              }}
            >
              <option value="">
                -- Select School Admin --
              </option>

              {admins.map((a) => (
                <option
                  key={a.id}
                  value={a.id}
                  disabled={a.is_assigned}
                >
                  {a.username}
                  {a.is_assigned
                    ? " (Already Assigned)"
                    : ""}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "13px 22px",
              backgroundColor: loading ? "#94a3b8" : "#2563eb",
              color: "#ffffff",
              border: "none",
              borderRadius: "7px",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: loading ? "not-allowed" : "pointer",
              alignSelf: "flex-start",
              minWidth: "130px",
            }}
          >
            {loading ? "Assigning..." : "Assign"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AssignSchool;
