import { useSearchParams } from "react-router-dom";

function Student() {
  const [searchParams] = useSearchParams();

  const studentName = searchParams.get("studentName");

  return (
    <div>
      <h1>Kết quả tìm kiếm</h1>
      <p>{studentName}</p>
    </div>
  );
}

export default Student;