import { useState } from "react";
import { useSearchParams } from "react-router-dom";

function Student() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [inputValue, setInputValue] = useState("");

  const studentName = searchParams.get("studentName");

  const handleSearch = () => {
    if (inputValue.trim() !== "") {
      setSearchParams({ studentName: inputValue });
    }
  };

  return (
    <div style={{ margin: "20px" }}>
      <input
        type="text"
        placeholder="Nhập từ khóa tìm kiếm"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{ padding: "8px", width: "250px" }}
      />
      <button
        onClick={handleSearch}
        style={{
          marginLeft: "8px",
          padding: "8px 16px",
          backgroundColor: "#1976d2",
          color: "#fff",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Tìm kiếm
      </button>

      {studentName && (
        <p style={{ marginTop: "20px" }}>
          Kết quả tìm kiếm cho sinh viên: <b>{studentName}</b>
        </p>
      )}
    </div>
  );
}

export default Student;