import React from "react";

function Modal({ title, children, onClose }) {
  return (
    <div style={{
      position: "fixed",
      inset: 0,
      backgroundColor: "rgba(0,0,0,0.4)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "1rem",
      zIndex: 1000
    }}>
      <div style={{
        width: "100%",
        maxWidth: "420px",
        backgroundColor: "white",
        borderRadius: "12px",
        boxShadow: "0 10px 15px rgba(0,0,0,0.1)",
        overflow: "hidden"
      }}>
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "1rem 1.25rem",
          borderBottom: "1px solid #e5e7eb",
          backgroundColor: "#f9fafb"
        }}>
          <h3 style={{ margin: 0, fontSize: "16px", fontWeight: 600, color: "#111827" }}>{title}</h3>
          <button onClick={onClose} style={{
            background: "none",
            border: "none",
            fontSize: "20px",
            cursor: "pointer",
            color: "#6b7280"
          }}>×</button>
        </div>
        <div style={{ padding: "1rem 1.25rem" }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default Modal;


