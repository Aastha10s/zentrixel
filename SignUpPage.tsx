import "./auth.css";

export default function SignUpPage() {
  return (
    <div className="auth-page">
      <div className="auth-card">

        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Register for HRMS access</p>

        <div className="name-row">
          <div className="name-field">
            <label>First Name</label>
            <input type="text" placeholder="Enter first name" />
          </div>

          <div className="name-field">
            <label>Last Name</label>
            <input type="text" placeholder="Enter last name" />
          </div>
        </div>

        <label>Email Address</label>
        <input type="email" placeholder="Enter email" />

        <label>Password</label>
        <input type="password" placeholder="Enter password" />

        <label>Role</label>
        <select>
          <option>Employee</option>
          <option>Manager</option>
          <option>Admin</option>
        </select>

        <label>Department</label>
        <select>
          <option>Engineering</option>
          <option>HR</option>
          <option>Finance</option>
        </select>

        <button className="auth-btn">Create Account</button>

        <div className="auth-footer">
          Already have an account? <a href="/login">Sign in</a>
        </div>

      </div>
    </div>
  );
}
