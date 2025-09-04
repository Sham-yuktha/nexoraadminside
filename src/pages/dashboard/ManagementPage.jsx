import React, { useEffect, useState } from "react";
import { getSchedules, getStudents } from "../../services/dataStore";
import { DEPARTMENTS, normalizeDepartment } from "../../utils/departments";
import Modal from "../../components/Modal";

function ManagementPage() {
  const [students, setStudents] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [activeModal, setActiveModal] = useState(null);
  const [studentForm, setStudentForm] = useState({ fullName: "", email: "", department: "" });
  const [scheduleForm, setScheduleForm] = useState({ title: "", date: "" });
  const [fileState, setFileState] = useState(null);
  const [range, setRange] = useState({ from: "", to: "" });

  useEffect(() => {
    setStudents(getStudents());
    setSchedules(getSchedules());
  }, []);

  const totalStudents = students.length || 0;
  const timetableSlots = schedules.length || 0;
  const tasksCount = 342;

  const openAddStudent = () => {
    setStudentForm({ fullName: "", email: "", department: DEPARTMENTS[0] });
    setActiveModal('addStudent');
  };
  const submitStudent = (e) => { e.preventDefault(); setActiveModal(null); };

  const openBulkStudents = () => { setFileState(null); setActiveModal('bulkStudents'); };
  const openFaceUpload = () => { setFileState(null); setActiveModal('faceUpload'); };
  const openGenerateReports = () => { setRange({ from: "", to: "" }); setActiveModal('generateReports'); };

  const openCreateSchedule = () => { setScheduleForm({ title: "", date: new Date().toISOString().slice(0,10) }); setActiveModal('createSchedule'); };
  const submitSchedule = (e) => { e.preventDefault(); setActiveModal(null); };

  const openSemesterTimetable = () => setActiveModal('semesterTimetable');
  const openFreeHour = () => setActiveModal('freeHourConfigure');
  const openRoomAssign = () => setActiveModal('roomAssignment');

  return (
    <>
    <div style={{ padding: "2rem", backgroundColor: "#f8fafc", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
          Management Dashboard
        </h1>
        <p style={{ fontSize: "16px", color: "#6b7280", margin: 0 }}>
          Manage students, timetables, and system settings
        </p>
      </div>

      {/* Summary Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2rem"
      }}>
        {/* Student Management */}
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
              <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#1f2937", margin: 0 }}>
                Student Management
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#1f2937", margin: 0 }}>
            {totalStudents}
          </p>
        </div>

        {/* Timetable Slots */}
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
              <span style={{ color: "white", fontSize: "20px" }}>📅</span>
            </div>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#1f2937", margin: 0 }}>
                Timetable Slots
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#1f2937", margin: 0 }}>
            {timetableSlots}
          </p>
        </div>

        {/* Task Management */}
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
              <span style={{ color: "white", fontSize: "20px" }}>📋</span>
            </div>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#1f2937", margin: 0 }}>
                Task Management
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "32px", fontWeight: "bold", color: "#1f2937", margin: 0 }}>
            {tasksCount}
          </p>
        </div>

        {/* System Settings */}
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
              <span style={{ color: "white", fontSize: "20px" }}>⚙️</span>
            </div>
            <div>
              <h3 style={{ fontSize: "16px", fontWeight: "600", color: "#1f2937", margin: 0 }}>
                System Settings
              </h3>
            </div>
          </div>
          <p style={{ fontSize: "16px", fontWeight: "600", color: "#10b981", margin: 0 }}>
            Active
          </p>
        </div>
      </div>

      {/* Management Sections */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
        gap: "1.5rem",
        marginBottom: "2rem"
      }}>
        {/* Student Management Section */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
                Student Management
              </h3>
              <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
                Manage student accounts and data
              </p>
            </div>
            <button onClick={openAddStudent} style={{
              backgroundColor: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "6px",
              padding: "0.5rem 1rem",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem"
            }}>
              <span>👤</span>
              + Add Student
            </button>
          </div>

          <div style={{ display: "grid", gap: "1rem" }}>
            {/* Bulk Import */}
            <div style={{
              backgroundColor: "#f8fafc",
              borderRadius: "8px",
              padding: "1rem",
              border: "1px solid #e5e7eb"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: "0 0 0.25rem 0" }}>
                    Bulk Import
                  </h4>
                  <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                    Import students from CSV file
                  </p>
                </div>
                <button onClick={openBulkStudents} style={{
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.5rem",
                  cursor: "pointer"
                }}>
                  📤 Import
                </button>
              </div>
            </div>

            {/* Face Data Upload */}
            <div style={{
              backgroundColor: "#f8fafc",
              borderRadius: "8px",
              padding: "1rem",
              border: "1px solid #e5e7eb"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: "0 0 0.25rem 0" }}>
                    Face Data Upload
                  </h4>
                  <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                    Upload facial recognition data
                  </p>
                </div>
                <button onClick={openFaceUpload} style={{
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.5rem",
                  cursor: "pointer"
                }}>
                  📤 Upload
                </button>
              </div>
            </div>

            {/* Generate Reports */}
            <div style={{
              backgroundColor: "#f8fafc",
              borderRadius: "8px",
              padding: "1rem",
              border: "1px solid #e5e7eb"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: "0 0 0.25rem 0" }}>
                    Generate Reports
                  </h4>
                  <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                    Export student data
                  </p>
                </div>
                <button onClick={openGenerateReports} style={{
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.5rem",
                  cursor: "pointer"
                }}>
                  📥 Export
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Timetable Management Section */}
        <div style={{
          backgroundColor: "white",
          borderRadius: "12px",
          padding: "1.5rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
          border: "1px solid #e5e7eb"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
                Timetable Management
              </h3>
              <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
                Create and manage class schedules
              </p>
            </div>
            <button onClick={openCreateSchedule} style={{
              backgroundColor: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "6px",
              padding: "0.5rem 1rem",
              fontSize: "14px",
              fontWeight: "500",
              cursor: "pointer"
            }}>
              + Create Schedule
            </button>
          </div>

          <div style={{ display: "grid", gap: "1rem" }}>
            {/* Semester Timetable */}
            <div style={{
              backgroundColor: "#f8fafc",
              borderRadius: "8px",
              padding: "1rem",
              border: "1px solid #e5e7eb"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: "0 0 0.25rem 0" }}>
                    Semester Timetable
                  </h4>
                  <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                    Manage semester-wide schedules
                  </p>
                </div>
                <button onClick={openSemesterTimetable} style={{
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.5rem",
                  cursor: "pointer"
                }}>
                  📅 Manage
                </button>
              </div>
            </div>

            {/* Free Hour Detection */}
            <div style={{
              backgroundColor: "#f8fafc",
              borderRadius: "8px",
              padding: "1rem",
              border: "1px solid #e5e7eb"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: "0 0 0.25rem 0" }}>
                    Free Hour Detection
                  </h4>
                  <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                    Auto-assign tasks during free periods
                  </p>
                </div>
                <button onClick={openFreeHour} style={{
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.5rem",
                  cursor: "pointer"
                }}>
                  ⚙️ Configure
                </button>
              </div>
            </div>

            {/* Room Assignment */}
            <div style={{
              backgroundColor: "#f8fafc",
              borderRadius: "8px",
              padding: "1rem",
              border: "1px solid #e5e7eb"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: "0 0 0.25rem 0" }}>
                    Room Assignment
                  </h4>
                  <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
                    Assign teachers to classrooms
                  </p>
                </div>
                <button onClick={openRoomAssign} style={{
                  backgroundColor: "#3b82f6",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                  padding: "0.5rem",
                  cursor: "pointer"
                }}>
                  🏢 Assign
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Control Section */}
      <div style={{
        backgroundColor: "white",
        borderRadius: "12px",
        padding: "1.5rem",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        border: "1px solid #e5e7eb"
      }}>
        <div style={{ marginBottom: "1rem" }}>
          <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#1f2937", margin: "0 0 0.5rem 0" }}>
            Attendance Control
          </h3>
          <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
            Override and manage attendance records
          </p>
        </div>

        {/* Attendance Summary Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1rem",
          marginBottom: "1.5rem"
        }}>
          {/* Approved Overrides */}
          <div style={{
            backgroundColor: "#f0fdf4",
            borderRadius: "8px",
            padding: "1rem",
            border: "1px solid #bbf7d0"
          }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "20px", marginRight: "0.5rem" }}>✅</span>
              <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: 0 }}>
                Approved Overrides
              </h4>
            </div>
            <p style={{ fontSize: "24px", fontWeight: "bold", color: "#10b981", margin: "0 0 0.25rem 0" }}>
              12
            </p>
            <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
              This month
            </p>
          </div>

          {/* Pending Requests */}
          <div style={{
            backgroundColor: "#fef2f2",
            borderRadius: "8px",
            padding: "1rem",
            border: "1px solid #fecaca"
          }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "20px", marginRight: "0.5rem" }}>❌</span>
              <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: 0 }}>
                Pending Requests
              </h4>
            </div>
            <p style={{ fontSize: "24px", fontWeight: "bold", color: "#ef4444", margin: "0 0 0.25rem 0" }}>
              5
            </p>
            <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
              Awaiting review
            </p>
          </div>

          {/* System Accuracy */}
          <div style={{
            backgroundColor: "#eff6ff",
            borderRadius: "8px",
            padding: "1rem",
            border: "1px solid #bfdbfe"
          }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "0.5rem" }}>
              <span style={{ fontSize: "20px", marginRight: "0.5rem" }}>📊</span>
              <h4 style={{ fontSize: "14px", fontWeight: "500", color: "#1f2937", margin: 0 }}>
                System Accuracy
              </h4>
            </div>
            <p style={{ fontSize: "24px", fontWeight: "bold", color: "#3b82f6", margin: "0 0 0.25rem 0" }}>
              98.7%
            </p>
            <p style={{ fontSize: "12px", color: "#6b7280", margin: 0 }}>
              Face recognition
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button onClick={() => setActiveModal('reviewRequests')} style={{
            backgroundColor: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "6px",
            padding: "0.75rem 1rem",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}>
            <span>👁️</span>
            Review Requests
          </button>
          
          <button onClick={() => setActiveModal('exportOverride')} style={{
            backgroundColor: "white",
            color: "#6b7280",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
            padding: "0.75rem 1rem",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}>
            <span>📥</span>
            Export Override Log
          </button>
          
          <button onClick={() => setActiveModal('configureRules')} style={{
            backgroundColor: "white",
            color: "#6b7280",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
            padding: "0.75rem 1rem",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem"
          }}>
            <span>⚙️</span>
            Configure Rules
          </button>
        </div>
      </div>
    </div>
    {activeModal === 'addStudent' && (
      <Modal title="Add Student" onClose={() => setActiveModal(null)}>
        <form onSubmit={submitStudent}>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Full Name</label>
              <input value={studentForm.fullName} onChange={(e) => setStudentForm({ ...studentForm, fullName: e.target.value })} required style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px" }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Email</label>
              <input type="email" value={studentForm.email} onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })} required style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px" }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Department</label>
              <select value={normalizeDepartment(studentForm.department)} onChange={(e) => setStudentForm({ ...studentForm, department: e.target.value })} style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px", backgroundColor: "white" }}>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
            <button type="button" onClick={() => setActiveModal(null)} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Cancel</button>
            <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Add</button>
          </div>
        </form>
      </Modal>
    )}

    {activeModal === 'bulkStudents' && (
      <Modal title="Bulk Import Students (CSV)" onClose={() => setActiveModal(null)}>
        <form onSubmit={(e) => { e.preventDefault(); setActiveModal(null); }}>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>CSV File</label>
              <input type="file" accept=".csv" onChange={(e) => setFileState(e.target.files?.[0] || null)} />
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
            <button type="button" onClick={() => setActiveModal(null)} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Cancel</button>
            <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Submit</button>
          </div>
        </form>
      </Modal>
    )}

    {activeModal === 'faceUpload' && (
      <Modal title="Upload Face Data" onClose={() => setActiveModal(null)}>
        <form onSubmit={(e) => { e.preventDefault(); setActiveModal(null); }}>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>ZIP or Images</label>
              <input type="file" multiple onChange={(e) => setFileState(e.target.files?.[0] || null)} />
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
            <button type="button" onClick={() => setActiveModal(null)} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Cancel</button>
            <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Submit</button>
          </div>
        </form>
      </Modal>
    )}

    {activeModal === 'generateReports' && (
      <Modal title="Generate Reports" onClose={() => setActiveModal(null)}>
        <form onSubmit={(e) => { e.preventDefault(); setActiveModal(null); }}>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>From</label>
                <input type="date" value={range.from} onChange={(e) => setRange({ ...range, from: e.target.value })} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>To</label>
                <input type="date" value={range.to} onChange={(e) => setRange({ ...range, to: e.target.value })} />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
            <button type="button" onClick={() => setActiveModal(null)} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Cancel</button>
            <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Export</button>
          </div>
        </form>
      </Modal>
    )}

    {activeModal === 'semesterTimetable' && (
      <Modal title="Semester Timetable" onClose={() => setActiveModal(null)}>
        <form onSubmit={(e) => { e.preventDefault(); setActiveModal(null); }}>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Semester</label>
              <select defaultValue="S1" style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px", backgroundColor: "white" }}>
                {Array.from({ length: 8 }).map((_, i) => (<option key={i} value={`S${i+1}`}>{`Semester ${i+1}`}</option>))}
              </select>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
            <button type="button" onClick={() => setActiveModal(null)} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Cancel</button>
            <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Open</button>
          </div>
        </form>
      </Modal>
    )}

    {activeModal === 'freeHourConfigure' && (
      <Modal title="Configure Free Hour Detection" onClose={() => setActiveModal(null)}>
        <form onSubmit={(e) => { e.preventDefault(); setActiveModal(null); }}>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Minimum Gap (minutes)</label>
              <input type="number" min="0" defaultValue={30} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Auto-assign Tasks</label>
              <select defaultValue="yes" style={{ padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px", backgroundColor: "white" }}>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
            <button type="button" onClick={() => setActiveModal(null)} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Cancel</button>
            <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Save</button>
          </div>
        </form>
      </Modal>
    )}

    {activeModal === 'roomAssignment' && (
      <Modal title="Assign Room" onClose={() => setActiveModal(null)}>
        <form onSubmit={(e) => { e.preventDefault(); setActiveModal(null); }}>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Teacher Name</label>
              <input placeholder="Enter teacher name" style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px" }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Room No.</label>
              <input placeholder="e.g., B-204" style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px" }} />
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
            <button type="button" onClick={() => setActiveModal(null)} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Cancel</button>
            <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Assign</button>
          </div>
        </form>
      </Modal>
    )}

    {activeModal === 'reviewRequests' && (
      <Modal title="Review Attendance Requests" onClose={() => setActiveModal(null)}>
        <form onSubmit={(e) => { e.preventDefault(); setActiveModal(null); }}>
          <p style={{ color: "#6b7280", margin: 0 }}>Placeholder view. No persistence. Choose filters and submit to close.</p>
          <div style={{ display: "grid", gap: "0.75rem", marginTop: "0.75rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Status</label>
              <select defaultValue="pending" style={{ padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px", backgroundColor: "white" }}>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
            <button type="button" onClick={() => setActiveModal(null)} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Close</button>
            <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Apply</button>
          </div>
        </form>
      </Modal>
    )}

    {activeModal === 'exportOverride' && (
      <Modal title="Export Override Log" onClose={() => setActiveModal(null)}>
        <form onSubmit={(e) => { e.preventDefault(); setActiveModal(null); }}>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>From</label>
                <input type="date" />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>To</label>
                <input type="date" />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
            <button type="button" onClick={() => setActiveModal(null)} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Cancel</button>
            <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Export</button>
          </div>
        </form>
      </Modal>
    )}

    {activeModal === 'configureRules' && (
      <Modal title="Configure Attendance Rules" onClose={() => setActiveModal(null)}>
        <form onSubmit={(e) => { e.preventDefault(); setActiveModal(null); }}>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <input type="checkbox" defaultChecked />
              Auto-approve when teacher confirms
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <input type="checkbox" />
              Require admin review for > 2 days
            </label>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
            <button type="button" onClick={() => setActiveModal(null)} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Cancel</button>
            <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Save</button>
          </div>
        </form>
      </Modal>
    )}
    {activeModal === 'createSchedule' && (
      <Modal title="Create Schedule" onClose={() => setActiveModal(null)}>
        <form onSubmit={submitSchedule}>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Title</label>
              <input value={scheduleForm.title} onChange={(e) => setScheduleForm({ ...scheduleForm, title: e.target.value })} required style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px" }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "14px", fontWeight: 500, color: "#374151", marginBottom: "0.25rem" }}>Date</label>
              <input type="date" value={scheduleForm.date} onChange={(e) => setScheduleForm({ ...scheduleForm, date: e.target.value })} required style={{ width: "100%", padding: "0.5rem", border: "1px solid #d1d5db", borderRadius: "6px" }} />
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", marginTop: "1rem" }}>
            <button type="button" onClick={() => setActiveModal(null)} style={{ backgroundColor: "white", color: "#374151", border: "1px solid #d1d5db", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Cancel</button>
            <button type="submit" style={{ backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "6px", padding: "0.5rem 0.75rem", cursor: "pointer" }}>Create</button>
          </div>
        </form>
      </Modal>
    )}
    </>
  );
}

export default ManagementPage;
