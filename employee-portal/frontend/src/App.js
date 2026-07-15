import { useState } from 'react';
import './App.css';
function App() {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [hasLoaded, setHasLoaded] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        department: '',
        salary: '',
    });
    function isEmployee(value) {
        return (value &&
            typeof value === 'object' &&
            typeof value.id === 'number' &&
            typeof value.name === 'string' &&
            typeof value.department === 'string' &&
            typeof value.salary === 'number');
    }
    async function loadEmployees() {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:5000/employees');
            const data = await response.json();
            if (!Array.isArray(data) || !data.every(isEmployee)) {
                console.error('Invalid employee list received from backend', data);
                setEmployees([]);
            }
            else {
                setEmployees(data);
                setHasLoaded(true);
            }
        }
        catch (error) {
            console.error('Failed to load employees', error);
            setEmployees([]);
        }
        finally {
            setLoading(false);
        }
    }
    const normalizedSearchTerm = searchTerm.trim().toLowerCase();
    const filteredEmployees = employees.filter((employee) => {
        const name = typeof employee.name === 'string' ? employee.name : '';
        return name.toLowerCase().includes(normalizedSearchTerm);
    });
    async function submitEmployee(event) {
        event.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/employees', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    department: formData.department,
                    salary: Number(formData.salary),
                }),
            });
            const newEmployee = await response.json();
            setEmployees((prevEmployees) => [...prevEmployees, newEmployee]);
            setFormData({ name: '', department: '', salary: '' });
        }
        catch (error) {
            console.error('Failed to add employee', error);
        }
    }
    return (<div className="app-container">
      <div className="card">
        <h1>Employee Portal</h1>
        <p>Welcome to the employee portal dashboard.</p>
        <button type="button" onClick={loadEmployees}>
          {loading ? 'Loading...' : 'Load Employees'}
        </button>

        <form onSubmit={submitEmployee} className="employee-form">
          <h2>Add Employee</h2>
          <input type="text" className="search-input" placeholder="Name" value={formData.name} onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))} required/>
          <input type="text" className="search-input" placeholder="Department" value={formData.department} onChange={(event) => setFormData((prev) => ({ ...prev, department: event.target.value }))} required/>
          <input type="number" className="search-input" placeholder="Salary" value={formData.salary} onChange={(event) => setFormData((prev) => ({ ...prev, salary: event.target.value }))} required/>
          <button type="submit">Submit Employee</button>
        </form>

        <input type="text" className="search-input" placeholder="Search by name" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)}/>

        {loading && <p className="status-message">Loading employees...</p>}

        {!loading && !hasLoaded && (<p className="status-message">Click the button to load employees.</p>)}

        {hasLoaded && filteredEmployees.length === 0 && (<p className="status-message">No employees match your search.</p>)}

        {filteredEmployees.length > 0 && (<div className="employee-list">
            <h2>Employees</h2>
            {filteredEmployees.map((employee) => (<div key={employee.id} className="employee-item">
                <p><strong>Name:</strong> {employee.name}</p>
                <p><strong>Department:</strong> {employee.department}</p>
                <p><strong>Salary:</strong> ${employee.salary}</p>
              </div>))}
          </div>)}
      </div>
    </div>);
}
export default App;
