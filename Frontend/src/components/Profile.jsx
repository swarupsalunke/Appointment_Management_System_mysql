import { useEffect, useState } from "react"
import axiosInstance from "../api/axiosInstance"

const Profile = () => {
  const [user, setUser] = useState(null)
  const [image, setImage] = useState(null)

  useEffect(() => {
    axiosInstance.get("/user/getUserInfo").then(res => {
      if (res.data.success) {
        setUser(res.data.user)
      }
    })
  }, [])

  const handleUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    const formData = new FormData()
    formData.append("image", file)

    const res = await axiosInstance.post(
      "/user/uploadProfile",
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    )

    if (res.data.success) {
      setUser(prev => ({ ...prev, image: res.data.file }))
    }
  }

  if (!user) return <p>Loading profile...</p>

  return (
    <div className="card p-4" style={{ maxWidth: 400 }}>
      <h4 className="mb-3">My Profile</h4>

      {/* Profile Image */}
      <div className="text-center mb-3">
        <img
          src={
            user.image
              ? `http://localhost:7005/uploads/${user.image}`
              : "https://via.placeholder.com/150"
          }
          alt="profile"
          className="rounded-circle"
          width="150"
          height="150"
        />
      </div>

      <input
        type="file"
        className="form-control mb-3"
        onChange={handleUpload}
      />

      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Role:</b> {user.role}</p>
    </div>
  )
}

export default Profile
