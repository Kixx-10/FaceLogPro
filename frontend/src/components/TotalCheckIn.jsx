import React, { useEffect, useState } from 'react'
import api from '../../api'

const TotalCheckIn = () => {
  const [users, setUsers] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const response = await api.get("/dashboard")
      setUsers(response.data.users)
    }

    fetchData()
  }, [])

  return (
    <div>
      <table className="min-w-full border-collapse border border-gray-300">
        
        <thead>
          <tr className='text-left'>
            <th>No</th>
            <th>Emp-ID</th>
            <th>Name</th>
            <th>Department</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center py-3">
                No Data
              </td>
            </tr>
          ) : (
            users.map((user, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{user.emp_id}</td>
                <td>{user.name}</td>
                <td>{user.department}</td>
              </tr>
            ))
          )}
        </tbody>

      </table>
    </div>
  )
}

export default TotalCheckIn