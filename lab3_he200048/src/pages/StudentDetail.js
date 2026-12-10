import { Link, useParams } from "react-router-dom";
import students from "../datas/student";

function StudentDetail() {
  const { id } = useParams();
  const student = students.find((s) => s.id === id);

  if (!student) {
    return (
      <div className="alert alert-warning">
        Không tìm thấy sinh viên. <Link to="/students">Quay lại</Link>
      </div>
    );
  }

  return (
    <div className="card shadow-sm mx-auto" style={{ maxWidth: 480 }}>
      <div className="card-header bg-primary text-white">
        <h3 className="mb-0">{student.name}</h3>
      </div>
      <ul className="list-group list-group-flush">
        <li className="list-group-item">ID: {student.id}</li>
        <li className="list-group-item">Ngành: {student.major}</li>
        <li className="list-group-item">GPA: {student.gpa.toFixed(2)}</li>
      </ul>
      <div className="card-body d-flex justify-content-between">
        <Link className="btn btn-outline-secondary" to="/students">
          Back to students
        </Link>
      </div>
    </div>
  );
}

export default StudentDetail;
