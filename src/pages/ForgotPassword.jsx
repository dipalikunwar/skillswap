const ForgotPassword = () => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Forgot Password</h2>

        <p style={{ fontSize: "14px", color: "#555", marginBottom: "14px" }}>
          Enter your registered email. We’ll send you a reset link.
        </p>

        <input type="email" placeholder="Email address" />

        <button className="auth-btn">Send Reset Link</button>

        <div className="auth-footer">
          Remember your password? <span>Login</span>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
