import { useState } from "react";
import { loginUser, registerUser } from "../api/userAPI";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   console.log("Login Data:", formData);
  //   const res = await loginUser(formData)
  //   if (res.data.success) {
  //     toast.success(res.data.msg)
  //     localStorage.setItem('token6163', res.data.token)
  //     navigate('/dashboard')
  //   } else {
  //     toast.error(res.data.msg)
  //   }
  // };

  const handleSubmit = async (e) => {
  e.preventDefault()

  try {
    const res = await loginUser(formData)

    if (res.data.success) {
      toast.success("Login successful ✅")
      const token = localStorage.getItem("token")
      navigate("/dashboard")
    } else {
      toast.error(res.data.msg || "Login failed")
    }
  } catch (error) {
    toast.error("Invalid credentials")
  }
}


  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header text-center">
              <h4>Login</h4>
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit}>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label">Password *</label>
                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn w-100"
                  style={{ backgroundColor: "#704264", color: "#fff", border: "none" }}
                >
                  Login
                </button>

                <div className="text-center mt-3">
                  <p>
                    Don’t have an account?{" "}
                    <span
                      style={{ color: "blue", cursor: "pointer" }}
                      onClick={() => navigate("/register")}
                    >
                      Register
                    </span>
                  </p>
                </div>


              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;