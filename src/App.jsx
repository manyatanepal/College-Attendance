
import { useState, useEffect } from "react";
import "./App.css";

const students = [
  { id: 1, name: "Manyata Nepal", className: "BIT 2nd Year", roll: "BIT001" },
  { id: 2, name: "Anusha Sharma", className: "BIT 2nd Year", roll: "BIT002" },
  { id: 3, name: "Aakriti Thapa", className: "BCA 1st Year", roll: "BCA001" },
  { id: 4, name: "Rija Shrestha", className: "BBA 2nd Year", roll: "BBA001" },
];

const teachers = [
  { id: 1, name: "Pratik Bhusal", subject: "Software Engineering" },
  { id: 2, name: "Gaurav Raut", subject: "Web Design" },
  { id: 3, name: "Sita Sharma", subject: "Database Management" },
];

const subjects = [
  "Software Engineering",
  "Web Design",
  "Database Management",
  "Computer Networks",
];

const classes = [
  "BIT 1st Year",
  "BIT 2nd Year",
  "BIT 3rd Year",
  "BIT 4th Year",
  "BCA 1st Year",
  "BCA 2nd Year",
  "BCA 3rd Year",
  "BCA 4th Year",
  "BBA 1st Year",
  "BBA 2nd Year",
  "BBA 3rd Year",
  "BBA 4th Year",
];

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("Dashboard");
  const [selectedClass, setSelectedClass] = useState("");

  // Student states
  const [studentList, setStudentList] = useState(() => {
    const savedStudents = localStorage.getItem("students");
    return savedStudents ? JSON.parse(savedStudents) : students;
  });

  const [search, setSearch] = useState("");
  const [newStudent, setNewStudent] = useState("");
  const [newRoll, setNewRoll] = useState("");
  const [newClass, setNewClass] = useState("");

  // Teacher states
  const [teacherList, setTeacherList] = useState(() => {
    const savedTeachers = localStorage.getItem("teachers");
    return savedTeachers ? JSON.parse(savedTeachers) : teachers;
  });

  const [newTeacher, setNewTeacher] = useState("");
  const [newTeacherSubject, setNewTeacherSubject] = useState("");

  // Attendance state
  const [attendance, setAttendance] = useState({});

  // Save student and teacher details
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(studentList));
  }, [studentList]);

  useEffect(() => {
    localStorage.setItem("teachers", JSON.stringify(teacherList));
  }, [teacherList]);

  const presentCount = Object.values(attendance).filter(
    (status) => status === "Present"
  ).length;

  const absentCount = Object.values(attendance).filter(
    (status) => status === "Absent"
  ).length;

  // Add student
  function addStudent() {
    if (!newStudent.trim() || !newRoll.trim() || !newClass) {
      alert("Please fill in all student details.");
      return;
    }

    const rollExists = studentList.some(
      (student) =>
        student.roll.toLowerCase() === newRoll.trim().toLowerCase()
    );

    if (rollExists) {
      alert("This roll number already exists.");
      return;
    }

    setStudentList((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newStudent.trim(),
        roll: newRoll.trim(),
        className: newClass,
      },
    ]);

    setNewStudent("");
    setNewRoll("");
    setNewClass("");

    alert("Student added successfully!");
  }

  // Delete student
  function deleteStudent(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      setStudentList((prev) =>
        prev.filter((student) => student.id !== id)
      );

      setAttendance((prev) => {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      });

      alert("Student deleted successfully!");
    }
  }

  // Add teacher
  function addTeacher() {
    if (!newTeacher.trim() || !newTeacherSubject) {
      alert("Please enter the teacher's name and select a subject.");
      return;
    }

    setTeacherList((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newTeacher.trim(),
        subject: newTeacherSubject,
      },
    ]);

    setNewTeacher("");
    setNewTeacherSubject("");

    alert("Teacher added successfully!");
  }

  // Delete teacher
  function deleteTeacher(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this teacher?"
    );

    if (confirmDelete) {
      setTeacherList((prev) =>
        prev.filter((teacher) => teacher.id !== id)
      );

      alert("Teacher deleted successfully!");
    }
  }

  // Mark attendance
  function markAttendance(id, status) {
    setAttendance((prev) => ({
      ...prev,
      [id]: status,
    }));
  }

  // Search students
  const filteredStudents = studentList.filter((student) =>
    `${student.name} ${student.roll} ${student.className}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Students belonging to the selected class
  const classStudents = studentList.filter(
    (student) => student.className === selectedClass
  );

  const menu = [
    { name: "Dashboard", icon: "📊" },
    { name: "Students", icon: "👨‍🎓" },
    { name: "Teachers", icon: "👩‍🏫" },
    { name: "Classes", icon: "🏫" },
    { name: "Subjects", icon: "📚" },
    { name: "Attendance", icon: "📝" },
    { name: "History", icon: "📅" },
    { name: "Reports", icon: "📈" },
    { name: "Notifications", icon: "🔔" },
    { name: "Profile", icon: "👤" },
  ];

  if (!loggedIn) {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="login-icon">🎓</div>
          <h1>College Attendance</h1>
          <p>Attendance Management System</p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setLoggedIn(true);
            }}
          >
            <label>Email Address</label>
            <input
              type="email"
              placeholder="admin@college.edu"
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              required
            />

            <button type="submit" className="login-btn">
              Login to Dashboard
            </button>
          </form>

          <small>College Management Portal © 2026</small>
        </div>
      </div>
    );
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">🎓</span>
          <div>
            <h2>AttendEase</h2>
            <small>College Portal</small>
          </div>
        </div>

        <p className="menu-title">MAIN MENU</p>

        <nav>
          {menu.map((item) => (
            <button
              key={item.name}
              className={
                page === item.name ? "menu-item active" : "menu-item"
              }
              onClick={() => {
                setPage(item.name);
                setSelectedClass("");
              }}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <button className="logout-btn" onClick={() => setLoggedIn(false)}>
          ↪ Logout
        </button>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{selectedClass || page}</h1>
            <p>Welcome back, Admin! Here's your college overview.</p>
          </div>

          <div className="admin-info">
            <div className="avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <small>Admin Account</small>
            </div>
          </div>
        </header>

        {/* Dashboard */}
        {page === "Dashboard" && (
          <>
            <div className="welcome-card">
              <div>
                <h2>Welcome to AttendEase 👋</h2>
                <p>
                  Manage students, teachers, and attendance in one place.
                </p>
              </div>
              <span className="welcome-emoji">🎓</span>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-icon purple">👨‍🎓</span>
                <p>Total Students</p>
                <h2>{studentList.length}</h2>
                <small>Registered students</small>
              </div>

              <div className="stat-card">
                <span className="stat-icon blue">👩‍🏫</span>
                <p>Total Teachers</p>
                <h2>{teacherList.length}</h2>
                <small>Active teachers</small>
              </div>

              <div className="stat-card">
                <span className="stat-icon green">✅</span>
                <p>Present Today</p>
                <h2>{presentCount}</h2>
                <small>Marked present</small>
              </div>

              <div className="stat-card">
                <span className="stat-icon orange">❌</span>
                <p>Absent Today</p>
                <h2>{absentCount}</h2>
                <small>Marked absent</small>
              </div>
            </div>

            <div className="content-card">
              <h2>Recent Students</h2>
              <StudentTable
                students={studentList.slice(0, 4)}
                onDelete={deleteStudent}
              />
            </div>

            <div className="content-card">
              <h2>Quick Actions</h2>
              <div className="quick-actions">
                <button onClick={() => setPage("Students")}>
                  ＋ Add Student
                </button>
                <button onClick={() => setPage("Teachers")}>
                  ＋ Add Teacher
                </button>
                <button onClick={() => setPage("Attendance")}>
                  📝 Mark Attendance
                </button>
                <button onClick={() => setPage("Reports")}>
                  📈 View Reports
                </button>
              </div>
            </div>
          </>
        )}

        {/* Student Management */}
        {page === "Students" && (
          <div className="content-card">
            <h2>Student Management</h2>

            <div className="toolbar">
              <input
                value={newStudent}
                onChange={(e) => setNewStudent(e.target.value)}
                placeholder="Enter student name"
              />

              <input
                value={newRoll}
                onChange={(e) => setNewRoll(e.target.value)}
                placeholder="Enter roll number"
              />

              <select
                value={newClass}
                onChange={(e) => setNewClass(e.target.value)}
              >
                <option value="">Select Class</option>
                {classes.map((className) => (
                  <option key={className} value={className}>
                    {className}
                  </option>
                ))}
              </select>

              <button onClick={addStudent}>+ Add Student</button>
            </div>

            <input
              className="search-box"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, roll number, or class..."
            />

            <StudentTable
              students={filteredStudents}
              onDelete={deleteStudent}
            />

            {filteredStudents.length === 0 && (
              <p>No students found.</p>
            )}
          </div>
        )}

        {/* Teacher Management */}
        {page === "Teachers" && (
          <div className="content-card">
            <h2>Teacher Management</h2>

            <div className="toolbar">
              <input
                value={newTeacher}
                onChange={(e) => setNewTeacher(e.target.value)}
                placeholder="Enter teacher name"
              />

              <select
                value={newTeacherSubject}
                onChange={(e) => setNewTeacherSubject(e.target.value)}
              >
                <option value="">Select Subject</option>
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>

              <button onClick={addTeacher}>+ Add Teacher</button>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Teacher Name</th>
                  <th>Subject</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {teacherList.map((teacher) => (
                  <tr key={teacher.id}>
                    <td>{teacher.name}</td>
                    <td>{teacher.subject}</td>
                    <td>
                      <span className="badge present">Active</span>
                    </td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => deleteTeacher(teacher.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {teacherList.length === 0 && <p>No teachers available.</p>}
          </div>
        )}

        {/* Class Management */}
        {page === "Classes" && (
          <div className="content-card">
            {!selectedClass ? (
              <>
                <h2>Select a Class</h2>
                <p>Choose a class to view its registered students.</p>

                <div className="stats-grid">
                  {classes.map((className) => {
                    const total = studentList.filter(
                      (student) => student.className === className
                    ).length;

                    return (
                      <div
                        className="stat-card class-card"
                        key={className}
                        onClick={() => setSelectedClass(className)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            setSelectedClass(className);
                          }
                        }}
                      >
                        <span className="stat-icon purple">🏫</span>
                        <h3>{className}</h3>
                        <p>{total} Registered Students</p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedClass(className);
                          }}
                        >
                          View Students →
                        </button>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <button
                  className="back-btn"
                  onClick={() => setSelectedClass("")}
                >
                  ← Back to Classes
                </button>

                <h2>{selectedClass}</h2>
                <p>
                  Students registered in {selectedClass}.
                </p>

                {classStudents.length > 0 ? (
                  <StudentTable
                    students={classStudents}
                    onDelete={deleteStudent}
                  />
                ) : (
                  <p>No students registered in this class yet.</p>
                )}
              </>
            )}
          </div>
        )}

        {/* Subject Management */}
        {page === "Subjects" && (
          <div className="content-card">
            <h2>Subject Management</h2>

            {subjects.map((subject) => (
              <div className="subject-item" key={subject}>
                <span>📚 {subject}</span>
                <span className="badge present">Active</span>
              </div>
            ))}
          </div>
        )}

        {/* Attendance */}
        {page === "Attendance" && (
          <div className="content-card">
            <h2>Mark Student Attendance</h2>
            <p>Select Present or Absent for each student.</p>

            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Roll Number</th>
                  <th>Class</th>
                  <th>Attendance</th>
                </tr>
              </thead>

              <tbody>
                {studentList.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.roll}</td>
                    <td>{student.className}</td>
                    <td>
                      <button
                        className="present-btn"
                        onClick={() =>
                          markAttendance(student.id, "Present")
                        }
                      >
                        Present
                      </button>

                      <button
                        className="absent-btn"
                        onClick={() =>
                          markAttendance(student.id, "Absent")
                        }
                      >
                        Absent
                      </button>

                      <span className="attendance-status">
                        {attendance[student.id] || "Not Marked"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Attendance History */}
        {page === "History" && (
          <div className="content-card">
            <h2>Attendance History</h2>
            <p>Today's attendance record</p>

            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {studentList.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{new Date().toLocaleDateString()}</td>
                    <td>
                      <span
                        className={`badge ${
                          attendance[student.id] === "Absent"
                            ? "absent"
                            : "present"
                        }`}
                      >
                        {attendance[student.id] || "Not Marked"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Reports */}
        {page === "Reports" && (
          <div className="content-card">
            <h2>Attendance Reports</h2>

            <div className="report-box">
              <h3>Today's Summary</h3>
              <p>Total Students: {studentList.length}</p>
              <p>Present: {presentCount}</p>
              <p>Absent: {absentCount}</p>
              <p>
                Not Marked:{" "}
                {studentList.length - presentCount - absentCount}
              </p>

              <h3>
                Attendance Percentage:{" "}
                {studentList.length
                  ? Math.round(
                      (presentCount / studentList.length) * 100
                    )
                  : 0}
                %
              </h3>
            </div>
          </div>
        )}

        {/* Notifications */}
        {page === "Notifications" && (
          <div className="content-card">
            <h2>Notifications</h2>

            <div className="subject-item">
              🔔 Welcome to AttendEase Admin Portal!
            </div>
            <div className="subject-item">
              📢 Please update today's attendance.
            </div>
            <div className="subject-item">
              📅 Attendance reports are available.
            </div>
          </div>
        )}

        {/* Profile */}
        {page === "Profile" && (
          <div className="content-card">
            <h2>Admin Profile</h2>
            <div className="profile-avatar">A</div>
            <h3>Administrator</h3>
            <p>Email: admin@college.edu</p>
            <p>Role: System Admin</p>
            <p>College Attendance Management System</p>
          </div>
        )}

        <footer>
          © 2026 AttendEase | College Attendance Management System
        </footer>
      </main>
    </div>
  );
}

function StudentTable({ students, onDelete }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Student Name</th>
          <th>Roll Number</th>
          <th>Class</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>{student.name}</td>
            <td>{student.roll}</td>
            <td>{student.className}</td>
            <td>
              <span className="badge present">Active</span>
            </td>
            <td>
              <button
                className="delete-btn"
                onClick={() => onDelete(student.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default App;
