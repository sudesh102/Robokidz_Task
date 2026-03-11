export default function EmployeeTable({ employees, onEdit, onDelete }) {
  if (employees.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
        <h3 style={{ color: 'var(--text-muted)' }}>No employee records found.</h3>
        <p style={{ marginTop: '0.5rem', color: '#9ca3af' }}>Register a new employee above to see them in this table.</p>
      </div>
    );
  }

  return (
    <div className="card table-container" style={{ padding: '0' }}>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id}>
              <td style={{ fontWeight: '500' }}>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.mobileNumber}</td>
              <td>{emp.department}</td>
              <td style={{ fontWeight: '600', color: 'var(--secondary-hover)' }}>
                {Number(emp.salary).toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}
              </td>
              <td className="actions">
                <button className="btn btn-edit btn-sm" onClick={() => onEdit(emp)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => onDelete(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
