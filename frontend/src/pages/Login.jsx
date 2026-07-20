import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/Api";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      const data = await loginUser(formData);

      // Save JWT Token
      localStorage.setItem("token", data.token);
       localStorage.setItem(
  "user",
  JSON.stringify(data.user)
);
      // Save User
      localStorage.setItem("user", JSON.stringify(data.user));

      setMessage(data.message);

      // Redirect to Home after 1 second
      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center mb-6">
          Login
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Login
          </button>

        </form>

        {message && (
          <p className="text-green-600 mt-4 text-center">
            {message}
          </p>
        )}

        {error && (
          <p className="text-red-600 mt-4 text-center">
            {error}
          </p>
        )}

      </div>
    </div>
  );
}

export default Login;