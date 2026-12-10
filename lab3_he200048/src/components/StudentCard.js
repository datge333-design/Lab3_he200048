import { Link } from "react-router-dom";

function StudentCard({ student, favorite, onToggle }) {
  return (
    <div className="card student-card h-100 shadow-sm text-center">
      <div className="card-body">
        <h5 className="card-title">{student.name}</h5>
        <p className="text-muted mb-2">{student.id}</p>
        <span className="badge bg-info text-dark me-2">{student.major}</span>
        <span className="badge bg-success">GPA {student.gpa.toFixed(2)}</span>
      </div>
      <div className="card-footer bg-white d-flex justify-content-between">
        <Link className="btn btn-sm btn-primary" to={`/students/${student.id}`}>
          View detail
        </Link>
        <button
          className="btn btn-sm btn-outline-warning"
          onClick={() => onToggle(student.id)}
        >
          {favorite ? "★" : "☆"}
        </button>
      </div>
    </div>
  );
}

export default StudentCard;
