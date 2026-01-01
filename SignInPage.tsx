import "./auth.css";

export default function SignInPage() {
  return (
    <div className="auth-page">
      <div className="auth-card">

        <h2 className="auth-title">Sign In</h2>
        <p className="auth-subtitle">Access your HRMS account</p>

        <label>Email Address</label>
        <input type="email" placeholder="Enter email" />

        <label>Password</label>
        <input type="password" placeholder="Enter password" />

        <div className="auth-extra">
          <label className="remember">
            <input type="checkbox" /> Remember me
          </label>

          <a className="forgot-password" href="#">
            Forgot Password?
          </a>
        </div>

        <button className="auth-btn">Sign In</button>

        <div className="auth-footer">
          Don’t have an account? <a href="/signup">Create Account</a>
        </div>

      </div>
    </div>
  );
}
