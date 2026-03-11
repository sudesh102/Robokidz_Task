import { useState, useEffect } from 'react';

export default function EmployeeForm({ selectedEmployee, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobileNumber: '',
    department: '',
    salary: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (selectedEmployee) {
      setFormData({
        ...selectedEmployee,
        salary: selectedEmployee.salary ? selectedEmployee.salary.toString() : ''
      });
    } else {
      setFormData({ name: '', email: '', mobileNumber: '', department: '', salary: '' });
    }
    setErrors({});
  }, [selectedEmployee]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Employee Name is mandatory';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is mandatory';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email should be in valid format';
    }
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = 'Mobile number is mandatory';
    } else if (!/^\d{10}$/.test(formData.mobileNumber)) {
      newErrors.mobileNumber = 'Mobile number must be exactly 10 digits';
    }
    if (!formData.department.trim()) newErrors.department = 'Department is mandatory';
    if (!formData.salary) {
      newErrors.salary = 'Salary is mandatory';
    } else if (isNaN(formData.salary)) {
      newErrors.salary = 'Salary must be a valid number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
      if (!selectedEmployee) {
        setFormData({ name: '', email: '', mobileNumber: '', department: '', salary: '' });
      }
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">{selectedEmployee ? 'Update Employee' : 'Registration Form'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Name</label>
            <input type="text" className="form-control" placeholder="enter full name" 
              value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>
          
          <div className="form-group">
            <label>Email</label>
            <input type="email" className="form-control" placeholder="enter email"
              value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label>Mobile Number</label>
            <input type="text" className="form-control" placeholder="1234567890"
              value={formData.mobileNumber} onChange={(e) => setFormData({...formData, mobileNumber: e.target.value})} />
            {errors.mobileNumber && <span className="error-text">{errors.mobileNumber}</span>}
          </div>

          <div className="form-group">
            <label>Department</label>
            <input type="text" className="form-control" placeholder="enter depart"
              value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} />
            {errors.department && <span className="error-text">{errors.department}</span>}
          </div>

          <div className="form-group full-width">
            <label>Salary (₹)</label>
            <input type="text" className="form-control" placeholder="50000"
              value={formData.salary} onChange={(e) => setFormData({...formData, salary: e.target.value})} />
            {errors.salary && <span className="error-text">{errors.salary}</span>}
          </div>
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
          <button type="submit" className="btn btn-primary">
            {selectedEmployee ? 'Update Record' : 'Save Record'}
          </button>
          
          {selectedEmployee && (
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
