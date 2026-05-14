import { Link, Navigate } from "react-router-dom";

import LoginForm from "../components/LoginForm";
import RoleHelper from "../components/RoleHelper";
import { DEMO_ACCOUNTS, DEMO_LOGIN_PASSWORD } from "../demoAccounts";
import { useAuth } from "../hooks/useAuth";

const LoginScreen = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <main className="authPage">
      <RoleHelper />
      <section className="authPanel">
        <p className="eyebrow">Welcome back</p>
        <h1>Role-based sign in</h1>
        <p>
          Permissions follow your role: Guest (book and save), Host (listings and
          bookings), Admin (full demo access). Use a demo card below or the same
          credentials you chose at registration.
        </p>
        <p className="authDemoHint">
          Built-in roles:{" "}
          {DEMO_ACCOUNTS.map((a, i) => (
            <span key={a.email}>
              <strong>{a.role}</strong> ({a.email})
              {i < DEMO_ACCOUNTS.length - 1 ? " · " : ""}
            </span>
          ))}
          . Password: <code>{DEMO_LOGIN_PASSWORD}</code>
        </p>
        <LoginForm />
        <p className="authSwitch">
          Need a new account? <Link to="/register">Create account</Link>
        </p>
      </section>
    </main>
  );
};

export default LoginScreen;
