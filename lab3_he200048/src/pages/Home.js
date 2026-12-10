import { Link } from "react-router-dom";
import students from "../datas/student";
import useFavorite from "../hooks/Favorite";

function Home() {
  const { favorites } = useFavorite();
  const favoriteStudents = students.filter((s) => favorites.includes(s.id));

  return (
    <div>
      <div className="bg-white rounded-3 shadow-sm p-5 text-center mb-4">
        <h1>Student Management System</h1>
        <p className="lead">Manage and explore student information easily</p>
        <p>
          Total students: <strong>{students.length}</strong>
        </p>
        <Link className="btn btn-primary" to="/students">
          View Student List
        </Link>
      </div>

      <h4>Sinh viên yêu thích ({favoriteStudents.length})</h4>
    </div>
  );
}

export default Home;
