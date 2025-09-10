import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface FormData {
  email: string;
  password: string;
  role: string;
}

function Login() {
  const navigate = useNavigate();

  const defaultUser: FormData = {
    email: "admin@gmail.com",
    password: "123",
    role: "Admin",
  };

  const [form, setForm] = useState<FormData>({
    email: "",
    password: "",
    role: "",
  });

  const [error, setError] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleLogin = () => {
    if (
      form.email === defaultUser.email &&
      form.password === defaultUser.password &&
      form.role === defaultUser.role
    ) {
      localStorage.setItem("isAuthenticated", "true");
      navigate("/account");
    } else {
      setError("Thông tin đăng nhập không chính xác!");
    }
  };

  return (
    <div style={{ margin: "20px" }}>
      <h2>Đăng nhập</h2>

      <input
        type="text"
        name="email"
        placeholder="Nhập email"
        value={form.email}
        onChange={handleChange}
      />
      <br />

      <input
        type="password"
        name="password"
        placeholder="Nhập mật khẩu"
        value={form.password}
        onChange={handleChange}
      />
      <br />

      <select name="role" value={form.role} onChange={handleChange}>
        <option value="">-- Chọn quyền --</option>
        <option value="Admin">Admin</option>
        <option value="User">User</option>
      </select>
      <br />

      <button onClick={handleLogin}>Đăng nhập</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default Login;