import React, { useEffect, useMemo, useState } from "react";
import { getTeachers, getStudents } from "../../services/dataStore";
import { DEPARTMENTS } from "../../utils/departments";
import Modal from "../../components/Modal";

function OverviewPage() {
  const [teacherCount, setTeacherCount] = useState(0);
  const [studentCount, setStudentCount] = useState(0);
  const [activeModal, setActiveModal] = useState(null); // 'uploadStudents' | 'uploadTeachers' | 'createTask' | 'recordAttendance'
  const [formState, setFormState] = useState({ title: "", description: "", date: "", file: null });

  useEffect(() => {
    setTeacherCount(getTeachers().length);
    setStudentCount(getStudents().length);
  }, []);

  const openModal = (key) => {
    setFormState({ title: "", description: "", date: new Date().toISOString().slice(0,10), file: null });
    setActiveModal(key);
  };

  const closeModal = () => setActiveModal(null);

  const submitModal = (e) => {
    e.preventDefault();
    // No persistence requested; just close.
    setActiveModal(null);
  };

  return (
    <div style={{ padding: "2rem", backgroundColor: "#f8fafc", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
          Dashboard Overview
        </h1>
        <p style={{ fontSize: "16px", color: "#6b7280", margin: 0 }}>
          Welcome to Smart Attendance University College System
        </p>
      </div>

      {/* KPI Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2rem"
      }}>
        {/* Total Students */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "1rem" }}>
            <div style={{
              width: "40px",
              height: "40px",
              backgroundColor: "#3b82f6",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: "1rem"
            }}>
              <span style={{ color: "white", fontSize: "20px" }}>👥</span>
            </div>
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: "500", color: "#6b7280", margin: 0 }}>
                Total Students
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#1f2937", margin: 0 }}>
            {studentCount}
          </p>
        </div>

        {/* Total Teachers */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "1rem" }}>
            <div style={{
              width: "40px",
              height: "40px",
              backgroundColor: "#10b981",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: "1rem"
            }}>
              <span style={{ color: "white", fontSize: "20px" }}>🎓</span>
            </div>
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: "500", color: "#6b7280", margin: 0 }}>
                Total Teachers
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#1f2937", margin: 0 }}>
            {teacherCount}
          </p>
        </div>

        {/* Overall Attendance */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "1rem" }}>
            <div style={{
              width: "40px",
              height: "40px",
              backgroundColor: "#10b981",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: "1rem"
            }}>
              <span style={{ color: "white", fontSize: "20px" }}>📊</span>
            </div>
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: "500", color: "#6b7280", margin: 0 }}>
                Overall Attendance
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#10b981", margin: 0 }}>
            87%
          </p>
        </div>

        {/* Today's Attendance */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "1rem" }}>
            <div style={{
              width: "40px",
              height: "40px",
              backgroundColor: "#10b981",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: "1rem"
            }}>
              <span style={{ color: "white", fontSize: "20px" }}>✅</span>
            </div>
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: "500", color: "#6b7280", margin: 0 }}>
                Today's Attendance
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#10b981", margin: 0 }}>
            1,089
          </p>
        </div>

        {/* Total Tasks */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "1rem" }}>
            <div style={{
              width: "40px",
              height: "40px",
              backgroundColor: "#8b5cf6",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: "1rem"
            }}>
              <span style={{ color: "white", fontSize: "20px" }}>📚</span>
            </div>
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: "500", color: "#6b7280", margin: 0 }}>
                Total Tasks
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#1f2937", margin: 0 }}>
            342
          </p>
        </div>

        {/* Completed Tasks */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: "1rem" }}>
            <div style={{
              width: "40px",
              height: "40px",
              backgroundColor: "#10b981",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: "1rem"
            }}>
              <span style={{ color: "white", fontSize: "20px" }}>✅</span>
            </div>
            <div>
              <h3 style={{ fontSize: "14px", fontWeight: "500", color: "#6b7280", margin: 0 }}>
                Completed Tasks
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#10b981", margin: 0 }}>
            286
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "1rem",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        border: "1px solid #e5e7eb",
        marginBottom: "2rem"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
          <h3 style={{ fontSize: "16px", fontWeight: 600, color: "#1f2937", margin: 0 }}>Quick Actions</h3>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          <button onClick={() => openModal('uploadStudents')} style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", fontSize: "14px", cursor: "pointer" }}>Upload Students CSV</button>
          <button onClick={() => openModal('uploadTeachers')} style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", fontSize: "14px", cursor: "pointer" }}>Upload Teachers CSV</button>
          <button onClick={() => openModal('createTask')} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", fontSize: "14px", cursor: "pointer" }}>Create Task</button>
          <button onClick={() => openModal('recordAttendance')} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", fontSize: "14px", cursor: "pointer" }}>Record Attendance</button>
        </div>
      </div>

      {/* Charts Section */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2rem"
      }}>
        {/* Attendance Trends */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 1rem 0" }}>
            Monthly Attendance Trends
          </h3>
          <div style={{
            height: "200px",
            backgroundColor: "#f8fafc",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #e5e7eb"
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "48px", marginBottom: "0.5rem" }}>📈</div>
              <p style={{ color: "#6b7280", margin: 0 }}>Attendance Chart</p>
              <p style={{ color: "#9ca3af", fontSize: "14px", margin: "0.5rem 0 0 0" }}>
                Jan: 85% → Aug: 90%
              </p>
            </div>
          </div>
        </div>

        {/* Task Completion Trends */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 1rem 0" }}>
            Task Completion Trends
          </h3>
          <div style={{
            height: "200px",
            backgroundColor: "#f8fafc",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #e5e7eb"
          }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "48px", marginBottom: "0.5rem" }}>📊</div>
              <p style={{ color: "#6b7280", margin: 0 }}>Task Completion Chart</p>
              <p style={{ color: "#9ca3af", fontSize: "14px", margin: "0.5rem 0 0 0" }}>
                Avg: 84% completion rate
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Department Performance Table */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "1.5rem",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        border: "1px solid #e5e7eb"
      }}>
        <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 1rem 0" }}>
          Department Performance
        </h3>
        <p style={{ fontSize: "14px", color: "#6b7280", margin: "0 0 1.5rem 0" }}>
          Overview of all departments
        </p>
        
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #e5e7eb" }}>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Department
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Students
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Teachers
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Total Classes
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Attendance Rate
                </th>
                <th style={{ textAlign: "left", padding: "0.75rem", fontSize: "14px", fontWeight: "500", color: "#374151" }}>
                  Performance
                </th>
              </tr>
            </thead>
            <tbody>
              {DEPARTMENTS.map((name, index) => ({
                dept: name,
                students: Math.floor(150 + Math.random()*200),
                teachers: Math.floor(6 + Math.random()*10),
                classes: Math.floor(20 + Math.random()*40),
                attendance: Math.floor(80 + Math.random()*15),
                performance: Math.floor(80 + Math.random()*20)
              })).map((row, index) => (
                <tr key={index} style={{ borderBottom: "1px solid #f3f4f6" }}>
                  <td style={{ padding: "0.75rem", fontSize: "14px", color: "#1f2937", fontWeight: "500" }}>
                    {row.dept}
                  </td>
                  <td style={{ padding: "0.75rem", fontSize: "14px", color: "#6b7280" }}>
                    {row.students}
                  </td>
                  <td style={{ padding: "0.75rem", fontSize: "14px", color: "#6b7280" }}>
                    {row.teachers}
                  </td>
                  <td style={{ padding: "0.75rem", fontSize: "14px", color: "#6b7280" }}>
                    {row.classes}
                  </td>
                  <td style={{ padding: "0.75rem", fontSize: "14px", color: row.attendance >= 90 ? "#10b981" : row.attendance >= 80 ? "#f59e0b" : "#ef4444" }}>
                    {row.attendance}%
                  </td>
                  <td style={{ padding: "0.75rem" }}>
                    <div style={{
                      width: "100px",
                      height: "8px",
                      backgroundColor: "#e5e7eb",
                      borderRadius: "4px",
                      overflow: "hidden"
                    }}>
                      <div style={{
                        width: `${row.performance}%`,
                        height: "100%",
                        backgroundColor: "#3b82f6",
                        borderRadius: "4px"
                      }}></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      {activeModal === 'uploadStudents' && (
        <Modal title="Upload Students CSV" onClose={closeModal}>
          <form onSubmit={submitModal}>
            <div style={{ display: "grid", gap: "0.75rem" }}>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>CSV File</label>
                <input type="file" accept=".csv" onChange={(e) => setFormState({ ...formState, file: e.target.files?.[0] || null })} style={{ width: "100%" }} />
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
              <button type="button" onClick={closeModal} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Cancel</button>
              <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Submit</button>
            </div>
          </form>
        </Modal>
      )}

      {activeModal === 'uploadTeachers' && (
        <Modal title="Upload Teachers CSV" onClose={closeModal}>
          <form onSubmit={submitModal}>
            <div style={{ display: "grid", gap: "0.75rem" }}>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>CSV File</label>
                <input type="file" accept=".csv" onChange={(e) => setFormState({ ...formState, file: e.target.files?.[0] || null })} style={{ width: "100%" }} />
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
              <button type="button" onClick={closeModal} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Cancel</button>
              <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Submit</button>
            </div>
          </form>
        </Modal>
      )}

      {activeModal === 'createTask' && (
        <Modal title="Create Task" onClose={closeModal}>
          <form onSubmit={submitModal}>
            <div style={{ display: "grid", gap: "0.75rem" }}>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Title</label>
                <input value={formState.title} onChange={(e) => setFormState({ ...formState, title: e.target.value })} required style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Description</label>
                <textarea value={formState.description} onChange={(e) => setFormState({ ...formState, description: e.target.value })} rows={3} style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px", resize: "vertical" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Due Date</label>
                <input type="date" value={formState.date} onChange={(e) => setFormState({ ...formState, date: e.target.value })} style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px" }} />
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
              <button type="button" onClick={closeModal} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Cancel</button>
              <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Submit</button>
            </div>
          </form>
        </Modal>
      )}

      {activeModal === 'recordAttendance' && (
        <Modal title="Record Attendance" onClose={closeModal}>
          <form onSubmit={submitModal}>
            <div style={{ display: "grid", gap: "0.75rem" }}>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Date</label>
                <input type="date" value={formState.date} onChange={(e) => setFormState({ ...formState, date: e.target.value })} style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px" }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Notes</label>
                <textarea value={formState.description} onChange={(e) => setFormState({ ...formState, description: e.target.value })} rows={3} style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px", resize: "vertical" }} />
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
              <button type="button" onClick={closeModal} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Cancel</button>
              <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Submit</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}

export default OverviewPage;
