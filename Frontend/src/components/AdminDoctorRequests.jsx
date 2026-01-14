import { useEffect, useState } from "react"
import axiosInstance from "../api/axiosInstance"
import { toast } from "react-toastify"


const AdminDoctorRequests = () => {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchRequests = async () => {
    try {
      const res = await axiosInstance.get("/doctor/pending")
      if (res.data.success) {
        setRequests(res.data.doctors)
      }
    } catch (error) {
      console.log(error)
      alert("Failed to fetch doctor requests")
    } finally {
      setLoading(false)
    }
  }

  // const approveDoctor = async (doctorId) => {
  //   try {
  //     const res = await axiosInstance.get(`/doctor/docStatus/${doctorId}`)
  //     if (res.data.success) {
  //       alert("Doctor approved successfully")
  //       fetchRequests() // refresh list
  //     }
  //   } catch (error) {
  //     console.log(error)
  //     alert("Approval failed")
  //   }
  // }

  const approveDoctor = async (doctorId) => {
    try {
      const res = await axiosInstance.get(`/doctor/docStatus/${doctorId}`)

      if (res.data.success) {
        toast.success("Doctor request approved successfully ✅")

        // approved doctor ko list se hata do
        setRequests(prev =>
          prev.filter(doc => doc.id !== doctorId)
        )
      } else {
        toast.error(res.data.msg || "Approval failed")
      }
    } catch (error) {
      console.log(error)
      toast.error("Something went wrong")
    }
  }

  const rejectDoctor = async (doctorId) => {
    try {
      const res = await axiosInstance.get(`/doctor/reject/${doctorId}`)

      if (res.data.success) {
        toast.info("Doctor request denied ❌")

        setRequests(prev =>
          prev.filter(doc => doc.id !== doctorId)
        )
      } else {
        toast.error(res.data.msg || "Reject failed")
      }
    } catch (error) {
      console.log(error)
      toast.error("Something went wrong")
    }
  }



  useEffect(() => {
    fetchRequests()
  }, [])

  if (loading) return <p>Loading...</p>

  return (
    <div>
      <h3 className="mb-3">Pending Doctor Requests</h3>

      {requests.length === 0 ? (
        <p>No pending requests</p>
      ) : (
        requests.map((doc) => (
          <div
            key={doc.id}
            className="card mb-3 p-3"
            style={{ maxWidth: 500 }}
          >
            <p><b>Name:</b> {doc.user.name}</p>
            <p><b>Email:</b> {doc.user.email}</p>
            <p><b>Specialist:</b> {doc.Specialist}</p>
            <p><b>Fees:</b> ₹{doc.fees}</p>
            <p><b>Status:</b> {doc.status}</p>

            <div className="d-flex gap-2">
              <button
                className="btn btn-success"
                onClick={() => approveDoctor(doc.id)}
              >
                Approve
              </button>

              <button
                className="btn btn-danger"
                onClick={() => rejectDoctor(doc.id)}
              >
                Denied
              </button>
            </div>

          </div>
        ))
      )}
    </div>
  )
}

export default AdminDoctorRequests
