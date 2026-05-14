import { Link, Navigate } from "react-router-dom";

import RegisterForm from "../components/RegisterForm";
import { useAuth } from "../hooks/useAuth";

const SignupScreen = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <main className="authPage">
      <section className="authPanel">
        <p className="eyebrow">Become a host</p>
        <h1>Register your host account</h1>
        <p>
          Create an account with a role. Guest, host, and admin accounts each
          receive different dashboard permissions. Use the same email and password
          later on the login page — they are stored only in this browser for the
          demo.
        </p>
        <RegisterForm />
        <p className="authSwitch">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </section>
    </main>
  );
};

export default SignupScreen;
