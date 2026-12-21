
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div style={container}>
      <div style={header}>
        <div>
          <h1 style={title}>👑 Admin Dashboard</h1>
          <p style={subtitle}>
            Manage users, schools & assignments
          </p>
        </div>

        <span style={badge}>Administrator</span>
      </div>

      <div style={grid}>
        <DashboardCard
          icon="👥"
          title="Create Users"
          desc="Create judges & school admins"
          color="#3b82f6"
          bg="#dbeafe"
          onClick={() => navigate("/admin/create-user")}
        />

        <DashboardCard
          icon="🏫"
          title="Manage Schools"
          desc="Create, update & delete schools"
          color="#10b981"
          bg="#d1fae5"
          onClick={() => navigate("/admin/schools")}
        />

        <DashboardCard
          icon="📋"
          title="Assign School"
          desc="Assign school to school admin"
          color="#8b5cf6"
          bg="#ede9fe"
          onClick={() => navigate("/admin/assign-school")}
        />
      </div>
    </div>
  );
}

function DashboardCard({
  icon,
  title,
  desc,
  color,
  bg,
  onClick,
}) {
  return (
    <div
      style={{
        ...card,
        borderTop: `4px solid ${color}`,
      }}
      onClick={onClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-7px)";
        e.currentTarget.style.boxShadow =
          "0 14px 28px rgba(15,23,42,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 5px 15px rgba(15,23,42,0.05)";
      }}
    >
      <div
        style={{
          ...iconBox,
          background: bg,
        }}
      >
        {icon}
      </div>

      <h3 style={cardTitle}>{title}</h3>

      <p style={cardDesc}>{desc}</p>

      <span style={{ ...action, color }}>
        Manage Now →
      </span>
    </div>
  );
}

const container = {
  padding: "45px 40px",
  minHeight: "calc(100vh - 160px)",
  background: "#f1f5f9",
  fontFamily: "Arial, sans-serif",
  boxSizing: "border-box",
};

const header = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "20px",
  marginBottom: "40px",
};

const title = {
  fontSize: "32px",
  fontWeight: "700",
  color: "#172554",
  margin: "0 0 12px",
};

const subtitle = {
  color: "#64748b",
  fontSize: "16px",
  margin: 0,
};

const badge = {
  background: "#dbeafe",
  color: "#1d4ed8",
  padding: "10px 20px",
  borderRadius: "25px",
  fontSize: "13px",
  fontWeight: "bold",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "25px",
};

const card = {
  padding: "30px",
  minHeight: "210px",
  background: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "16px",
  cursor: "pointer",
  boxShadow: "0 5px 15px rgba(15,23,42,0.05)",
  transition: "all 0.3s ease",
  boxSizing: "border-box",
};

const iconBox = {
  width: "55px",
  height: "55px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: "14px",
  fontSize: "27px",
  marginBottom: "22px",
};

const cardTitle = {
  fontSize: "20px",
  color: "#1e293b",
  marginBottom: "12px",
};

const cardDesc = {
  fontSize: "14px",
  lineHeight: "1.7",
  color: "#64748b",
  marginBottom: "22px",
};

const action = {
  fontSize: "14px",
  fontWeight: "bold",
};

