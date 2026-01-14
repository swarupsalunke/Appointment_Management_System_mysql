import axios from 'axios'
import { useEffect, useState } from 'react'
import { deleteAppointment, updateAppointment } from '../api/appointmentAPI'
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"
import { getDoctorList } from '../api/userAPI'
import { toast } from "react-toastify"
import axiosInstance from "../api/axiosInstance"
import { getLoggedUser } from "../api/userAPI"






const Appointments = () => {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [newDateTime, setNewDateTime] = useState(null)
  const [doctors, setDoctors] = useState([])
  const [selectedDoctor, setSelectedDoctor] = useState('')
  const [prevStatuses, setPrevStatuses] = useState({})
  const [loggedUser, setLoggedUser] = useState(null)




const fetchAppointments = async () => {
  try {
    const res = await axiosInstance.get("/appointment/allAppointments")
    if (res.data.success) {
      setAppointments(res.data.appointments)
    }
  } catch (error) {
    console.log(error)
  }
}


//   const handleDateUpdate = async () => {
//   const res = await updateAppointment(selectedAppointment.id, {
//     dateTime: newDateTime,
//     doctorId: selectedDoctor
//   })

//   if (res.data.success) {
//     alert("Appointment updated")

//     setAppointments(prev =>
//       prev.map(app =>
//         app.id === selectedAppointment.id
//           ? {
//               ...app,
//               dateTime: newDateTime,
//               doctorId: selectedDoctor,
//               doctor: doctors.find(d => d.id === Number(selectedDoctor))
//             }
//           : app
//       )
//     )

//     setSelectedAppointment(null)
//   }
// }

const handleDateUpdate = async () => {
  try {
    const res = await updateAppointment(selectedAppointment.id, {
      dateTime: newDateTime,
      doctorId: selectedDoctor
    })

    if (res.data.success) {
      toast.success("Appointment updated successfully ✏️")

      setAppointments(prev =>
        prev.map(app =>
          app.id === selectedAppointment.id
            ? {
                ...app,
                dateTime: newDateTime,
                doctorId: selectedDoctor,
                doctor: doctors.find(d => d.id === Number(selectedDoctor))
              }
            : app
        )
      )

      setSelectedAppointment(null)
    } else {
      toast.error(res.data.msg || "Update failed")
    }
  } catch (error) {
    console.log(error)
    toast.error("Something went wrong")
  }
}


  // const handleDelete = async (id) => {
  //   if (!window.confirm("Are you sure?")) return

  //   const res = await deleteAppointment(id)

  //   if (res.data.success) {
  //     alert("Appointment deleted")

  //     setAppointments(prev =>
  //       prev.filter(app => app.id !== id)
  //     )
  //   }
  // }

  const handleDelete = async (id) => {
  if (!window.confirm("Are you sure?")) return

  try {
    const res = await deleteAppointment(id)

    if (res.data.success) {
      toast.success("Appointment Cancel successfully 🗑️")

      setAppointments(prev =>
        prev.filter(app => app.id !== id)
      )
    } else {
      toast.error(res.data.msg || "Cancel failed")
    }
  } catch (error) {
    console.log(error)
    toast.error("Something went wrong")
  }
}



  // useEffect(() => {
    
  //   axios
  //     .get('http://localhost:7005/api/appointment/allAppointments')
  //     .then(res => {
  //       setAppointments(res.data.appointments || [])
  //     })
  //     .catch(err => {
  //       console.log(err)
  //     })
  //     .finally(() => {
  //       setLoading(false)
  //     })
  //       getDoctorList().then(res => {
  //   if (res.data.success) {
  //     setDoctors(res.data.doctors)
  //   }
  // })
  // }, [])


  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       // 🔥 APPOINTMENTS (ROLE BASED)
  //       const res = await axiosInstance.get("/appointment/allAppointments")
  //       setAppointments(res.data.appointments || [])

  //       // 🔥 DOCTORS LIST
  //       const docRes = await getDoctorList()
  //       if (docRes.data.success) {
  //         setDoctors(docRes.data.doctors)
  //       }
  //     } catch (error) {
  //       console.log(error)
  //     } finally {
  //       setLoading(false)
  //     }
  //   }

  //   fetchData()
  // }, [])

  useEffect(() => {
  const fetchData = async () => {
    try {
      // 🔥 APPOINTMENTS (ROLE BASED)
      const res = await axiosInstance.get("/appointment/allAppointments")
      const newAppointments = res.data.appointments || []

      // 🔔 STATUS CHANGE CHECK (ACCEPT / REJECT)
      newAppointments.forEach(app => {
        const oldStatus = prevStatuses[app.id]

        if (oldStatus && oldStatus !== app.status) {
          if (app.status === "Accepted") {
            toast.success("Your appointment has been accepted ✅")
          }

          if (app.status === "Reject") {
            toast.error("Your appointment has been rejected ❌")
          }
        }
      })

      // 🧠 SAVE CURRENT STATUSES
      const statusMap = {}
      newAppointments.forEach(app => {
        statusMap[app.id] = app.status
      })

      setPrevStatuses(statusMap)
      setAppointments(newAppointments)

      // 🔥 DOCTORS LIST
      const docRes = await getDoctorList()
      if (docRes.data.success) {
        setDoctors(docRes.data.doctors)
      }

    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  fetchData()
}, [])


const openUpdateModal = (appointment) => {
  setSelectedAppointment(appointment)
  setNewDateTime(new Date(appointment.dateTime))
  setSelectedDoctor(appointment.doctorId)
}



  if (loading) return <p>Loading appointments...</p>



  return (
    <div>
      <h2>All Appointments</h2>

      {appointments.length === 0 ? (
        <p>No appointments found</p>
      ) : (
        appointments.map(app => (
          <div key={app.id} style={{ border: '1px solid #ccc', margin: 10, padding: 10 }}>
            <p><b>Patient:</b> {app.patient?.name}</p>
            <p><b>Doctor:</b> {app.doctor?.name}</p>
            <p><b>Status:</b> {app.status}</p>
            <p><b>Date:</b> {new Date(app.dateTime).toLocaleString()}</p>
            <button
              className="btn btn-warning btn-sm me-2"
              onClick={() => openUpdateModal(app)}
            >
              Update
            </button>

            <button
              onClick={() => handleDelete(app.id)}
              className="btn btn-danger btn-sm"
            >Cancel</button>
          </div>
        ))
      )}
      {selectedAppointment && (
  <div className="modal d-block bg-dark bg-opacity-50">
    <div className="modal-dialog">
      <div className="modal-content p-3">

        <h5>Select Date & Time</h5>

        <DatePicker
          selected={newDateTime}
          onChange={(date) => setNewDateTime(date)}
          showTimeSelect
          timeIntervals={1}
          dateFormat="MMMM d, yyyy h:mm aa"
          className="form-control"
        />

        <div className="mt-3 text-end">
          <button
            className="btn btn-secondary me-2"
            onClick={() => setSelectedAppointment(null)}
          >
            Cancel
          </button>

          <button
            className="btn btn-success"
            onClick={handleDateUpdate}
          >
            Save
          </button>
          <div className="mt-3">
  <label className="form-label">Select Doctor</label>
  <select
    className="form-select"
    value={selectedDoctor}
    onChange={(e) => setSelectedDoctor(e.target.value)}
  >
    <option value="">-- Select Doctor --</option>
    {doctors.map(doc => (
      <option key={doc.id} value={doc.id}>
        {doc.name}
      </option>
    ))}
  </select>
</div>

        </div>

      </div>
    </div>
  </div>
)}

    </div>
    
  )
}

export default Appointments
