import { useState, useEffect } from 'react';
import EmployeeForm from './components/EmployeeForm';
import EmployeeTable from './components/EmployeeTable';
import * as api from './services/api';

function App() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const data = await api.fetchEmployees();
      setEmployees(data);
    } catch (err) {
      setError('Wait for backend server to start. Failed to load employees: ' + err.message);
    }
  };

  const handleFormSubmit = async (employeeData) => {
    try {
      setError(null);
      if (selectedEmployee) {
        await api.updateEmployee(selectedEmployee.id, employeeData);
        setSelectedEmployee(null);
      } else {
        await api.createEmployee(employeeData);
      }
      loadEmployees();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await api.deleteEmployee(id);
        loadEmployees();
      } catch (err) {
        setError('Failed to delete employee: ' + err.message);
      }
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>Employee Management System</h1>
      </header>
      
      {error && (
        <div style={{ background: '#FEE2E2', color: '#B91C1C', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid #F87171' }}>
          {error}
        </div>
      )}

      <EmployeeForm 
        selectedEmployee={selectedEmployee} 
        onSubmit={handleFormSubmit}
        onCancel={() => setSelectedEmployee(null)}
      />
      
      <div style={{ marginTop: '3rem', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.5rem' }}>Employee Records</h2>
        <span style={{ background: 'var(--primary)', color: 'white', padding: '4px 12px', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 'bold' }}>
          {employees.length} Employees
        </span>
      </div>

      <EmployeeTable 
        employees={employees} 
        onEdit={handleEdit} 
        onDelete={handleDelete} 
      />
    </div>
  );
}

export default App;
