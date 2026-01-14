import axios from 'axios'
import { useEffect, useState } from 'react'

const DoctorsList = () => {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')


    if (!token) {
      console.log('No token found')
      setLoading(false)
      return
    }

    axios.get('http://localhost:7005/api/user/doctorList', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
    .then(res => {
      console.log('Doctors API Response:', res.data)
      setDoctors(res.data.doctors || [])
    })
    .catch(err => {
      console.error('Doctors API Error:', err.response || err)
    })
    .finally(() => {
      setLoading(false)
    })
  }, [])

  if (loading) {
    return <p>Loading doctors...</p>
  }

  return (
    <div>
      <h2>Doctors List</h2>

      {doctors.length === 0 ? (
        <p>No doctors found</p>
      ) : (
        doctors.map(doc => (
          <div key={doc.id} style={{ border: '1px solid #ccc', padding: 10, marginBottom: 10 }}>
            <p><b>Name:</b> {doc.name}</p>
            <p><b>Email:</b> {doc.email}</p>
          </div>
        ))
      )}
    </div>
  )
}

export default DoctorsList
