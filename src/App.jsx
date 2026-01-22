export default function App() {
  const student = {
    name: "Arun Kumar",
    regNo: "24CS1001",
    dept: "CSE",
    year: "II Year",
    email: "arun.kumar@klu.edu.in",
    cgpa: "8.6",
  };

  const styles = {
    page: {
      minHeight: "100vh",
      padding: "30px",
      fontFamily: "Arial, sans-serif",
      background: "linear-gradient(135deg, #e8f5e9, #e3f2fd)",
    },
    title: {
      textAlign: "center",
      marginBottom: "20px",
      color: "#222",
    },
    card: {
      width: "420px",
      margin: "0 auto",
      background: "white",
      borderRadius: "18px",
      padding: "22px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
      border: "2px solid #eee",
      position: "relative",
    },
    badge: {
      position: "absolute",
      top: "18px",
      right: "18px",
      background: "#2e7d32",
      color: "white",
      fontSize: "12px",
      fontWeight: "bold",
      padding: "6px 10px",
      borderRadius: "999px",
    },
    name: { margin: "10px 0 4px", color: "#0d47a1" },
    sub: { margin: "0 0 14px", color: "#555" },
    grid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "12px",
    },
    box: {
      padding: "12px",
      borderRadius: "12px",
      background: "#f1f8ff",
      border: "1px solid #cfe8ff",
    },
    label: { margin: 0, fontSize: "12px", color: "#6b6b6b" },
    value: { margin: "6px 0 0", fontWeight: "bold", color: "#1f1f1f" },
    btn: {
      width: "100%",
      marginTop: "16px",
      padding: "12px",
      border: "none",
      borderRadius: "12px",
      fontWeight: "bold",
      color: "white",
      background: "linear-gradient(90deg, #7b1fa2, #1565c0)",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Student Information (Inline CSS)</h1>

      <div style={styles.card}>
        <div style={styles.badge}>VERIFIED</div>

        <h2 style={styles.name}>{student.name}</h2>
        <p style={styles.sub}>
          Reg No: <b>{student.regNo}</b>
        </p>

        <div style={styles.grid}>
          <div style={styles.box}>
            <p style={styles.label}>Department</p>
            <p style={styles.value}>{student.dept}</p>
          </div>
          <div style={styles.box}>
            <p style={styles.label}>Year</p>
            <p style={styles.value}>{student.year}</p>
          </div>
          <div style={styles.box}>
            <p style={styles.label}>Email</p>
            <p style={styles.value}>{student.email}</p>
          </div>
          <div style={styles.box}>
            <p style={styles.label}>CGPA</p>
            <p style={styles.value}>{student.cgpa}</p>
          </div>
        </div>

        <button style={styles.btn}>Download ID Card</button>
      </div>
    </div>
  );
}