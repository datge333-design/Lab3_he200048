import { useState } from "react";
import students from "../datas/student";
import useFavorite from "../hooks/Favorite";
import StudentCard from "../components/StudentCard";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 4;

function Student() {
  const [search, setSearch] = useState("");
  const [major, setMajor] = useState("All");
  const [page, setPage] = useState(1);
  const { toggleFavorite, isFavorite } = useFavorite();

  const list = students.filter(
    (s) =>
      s.name.toLowerCase().includes(search.trim().toLowerCase()) &&
      (major === "All" || s.major === major),
  );
  const totalPages = Math.ceil(list.length / PAGE_SIZE);
  const shown = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <h2 className="mb-3">Danh sách sinh viên</h2>

      <div className="row g-2 mb-4">
        <div className="col-md-8">
          <input
            className="form-control"
            placeholder="Tìm theo tên..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={major}
            onChange={(e) => {
              setMajor(e.target.value);
              setPage(1);
            }}
          >
            <option value="All">Tất cả ngành</option>
            <option value="SE">SE</option>
            <option value="BA">BA</option>
            <option value="MC">MC</option>
          </select>
        </div>
      </div>

      <div className="row g-3">
        {shown.map((s) => (
          <div className="col-sm-6 col-lg-3" key={s.id}>
            <StudentCard
              student={s}
              favorite={isFavorite(s.id)}
              onToggle={toggleFavorite}
            />
          </div>
        ))}
      </div>
      {list.length === 0 && (
        <p className="text-center">Không tìm thấy sinh viên.</p>
      )}

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      <div>
        <p>Total student: {list.length}</p>
      </div>
    </div>
  );
}

export default Student;
