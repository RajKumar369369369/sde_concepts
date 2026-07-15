import { useEffect, useState } from 'react'
import './App.css'
import type { Employee } from '@employee-portal/shared'
import { employeeArraySchema, employeeCreateSchema } from '@employee-portal/shared'

const API_BASE = 'http://127.0.0.1:5000'

function App() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [hasLoaded, setHasLoaded] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    salary: '',
  })

  async function loadEmployees() {
    setLoading(true)

    try {
      const response = await fetch(`${API_BASE}/employees`)
      const data = await response.json()

      const validation = employeeArraySchema.safeParse(data)

      if (!validation.success) {
        console.error('Invalid employee list received from backend', validation.error.format())
        setEmployees([])
      } else {
        setEmployees(validation.data)
        setHasLoaded(true)
      }
    } catch (error) {
      console.error('Failed to load employees', error)
      setEmployees([])
    } finally {
      setLoading(false)
    }
  }

  const normalizedSearchTerm = searchTerm.trim().toLowerCase()
  const filteredEmployees = employees.filter((employee) => {
    const name = typeof employee.name === 'string' ? employee.name : ''
    return name.toLowerCase().includes(normalizedSearchTerm)
  })

  useEffect(() => {
    loadEmployees()
  }, [])

  async function submitEmployee(event: React.FormEvent) {
    event.preventDefault()

    try {
      const validation = employeeCreateSchema.safeParse({
        name: formData.name,
        department: formData.department,
        salary: formData.salary,
      })

      if (!validation.success) {
        console.error('Employee input is invalid', validation.error.format())
        return
      }

      const response = await fetch('http://localhost:5000/employees', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(validation.data),
      })

      const newEmployee = await response.json()
      setEmployees((prevEmployees) => [...prevEmployees, newEmployee])
      setFormData({ name: '', department: '', salary: '' })
    } catch (error) {
      console.error('Failed to add employee', error)
    }
  }

  return (
    <div className="app-container">
      <div className="card">
        <h1>Employee Portal</h1>
        <p>Welcome to the employee portal dashboard.</p>

        <div className="controls-row">
          <button type="button" onClick={loadEmployees}>
            {loading ? 'Loading...' : 'Load Employees'}
          </button>
          <input
            type="text"
            className="search-input"
            placeholder="Search by name"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <form onSubmit={submitEmployee} className="employee-form">
          <h2>Add Employee</h2>
          <input
            type="text"
            className="input-field"
            placeholder="Name"
            value={formData.name}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, name: event.target.value }))
            }
            required
          />
          <input
            type="text"
            className="input-field"
            placeholder="Department"
            value={formData.department}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, department: event.target.value }))
            }
            required
          />
          <input
            type="number"
            className="input-field"
            placeholder="Salary"
            value={formData.salary}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, salary: event.target.value }))
            }
            required
          />
          <button type="submit">Submit Employee</button>
        </form>

        {loading && <p className="status-message">Loading employees...</p>}

        {!loading && !hasLoaded && (
          <p className="status-message">Click the button to load employees.</p>
        )}

        {hasLoaded && filteredEmployees.length === 0 && (
          <p className="status-message">No employees match your search.</p>
        )}

        {filteredEmployees.length > 0 && (
          <div className="employee-list">
            <h2>Employees</h2>
            {filteredEmployees.map((employee) => (
              <div key={employee.id} className="employee-item">
                <p><strong>Name:</strong> {employee.name}</p>
                <p><strong>Department:</strong> {employee.department}</p>
                <p><strong>Salary:</strong> ${employee.salary}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
