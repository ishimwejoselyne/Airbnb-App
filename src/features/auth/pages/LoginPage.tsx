import { Navigate } from "react-router-dom";

import LoginForm from "../components/LoginForm";
import { useAuth } from "../hooks/useAuth";

const LoginPage = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <main className="authPage">
      <section className="authPanel">
        <p className="eyebrow">Welcome back</p>
        <h1>Log in to manage your stays</h1>
        <p>
          Use any email and password to enter the demo dashboard and protected
          account area.
        </p>
        <LoginForm />
      </section>
    </main>
  );
};

export default LoginPage;
