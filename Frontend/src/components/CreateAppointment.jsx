import React, { useState, useEffect } from 'react'
import { getDoctorList } from '../api/userAPI'
import { saveAppointment } from '../api/appointmentAPI'
import { toast } from "react-toastify"


const CreateAppointment = () => {
    const [doctors,setDoctors] = useState([])
    const [dateTimeInput, setDateTimeInput] = useState('')
    const [doctorID, setDoctorId] = useState()

    async function fetchData(){
        const res = await getDoctorList()
        if(res.data.success){
            setDoctors(res.data.doctors)
        }
    }

 useEffect(() => {
    fetchData()
  }, [])

//   async function handleSubmit(e) {
//   e.preventDefault()

//   const res = await saveAppointment({
//     dateTime: dateTimeInput,
//     doctorId: doctorID
//   })

//   if (res.data.success) {
//     alert("Appointment created successfully")
//     setDateTimeInput('')
//     setDoctorId('')
//   }
// }

async function handleSubmit(e) {
  e.preventDefault()

  if (!dateTimeInput || !doctorID) {
    toast.error("Please select date & doctor")
    return
  }

  try {
    const res = await saveAppointment({
      dateTime: dateTimeInput,
      doctorId: doctorID
    })

    if (res.data.success) {
      toast.success("Appointment created successfully ✅")

      // optional: reset form
      setDateTimeInput("")
      setDoctorId("")
    } else {
      toast.error(res.data.msg || "Appointment not created")
    }
  } catch (error) {
    console.log(error)
    toast.error("Something went wrong")
  }
}

  return (
     <div className="card p-4">
      <h4>Create Appointment</h4>

      <form onSubmit={handleSubmit}>

        {/* Date & Time */}
        <div className="mb-3">
          <label className="form-label">Select Date & Time</label>
          <input
            type="datetime-local"
            className="form-control"
            value={dateTimeInput}
            onChange={(e) => setDateTimeInput(e.target.value)}
          />
        </div>

        {/* Doctor List */}
        <div className="mb-3">
          <label className="form-label">Select Doctor</label>
          <select
            className="form-select"
            value={doctorID}
            onChange={(e) => setDoctorId(e.target.value)}
          >
            <option value="">-- Select Doctor --</option>
            {doctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                {doc.name}
              </option>
            ))}
          </select>
        </div>

       <button
  type="submit"
  className="btn btn-primary"
  style={{ backgroundColor: "#CE7E5A", borderColor:"#CE7E5A"}}
>
  Create Appointment
</button>

      </form>
    </div>
  )
}

export default CreateAppointment