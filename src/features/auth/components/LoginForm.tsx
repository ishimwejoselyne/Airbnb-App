import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";

import { DEMO_LOGIN_PASSWORD } from "../demoAccounts";
import { useAuth } from "../hooks/useAuth";

import DemoLoginPicker from "./DemoLoginPicker";

type LocationState = {
  from?: {
    pathname?: string;
  };
};

const LoginForm = () => {
  const [email, setEmail] = useState("guest@demo.airbnb");
  const [password, setPassword] = useState(DEMO_LOGIN_PASSWORD);
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as LocationState | null;
  const redirectTo = state?.from?.pathname || "/dashboard";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const ok = login(email, password);
    if (!ok) {
      const message =
        "Sign-in failed. Use a demo account card below, or the email and password you used at registration.";
      setError(message);
      toast.error(message);
      return;
    }

    toast.success("Signed in");
    navigate(redirectTo, { replace: true });
  };

  return (
    <>
      <DemoLoginPicker
        onSelectAccount={(pickedEmail) => {
          setEmail(pickedEmail);
          setPassword(DEMO_LOGIN_PASSWORD);
          setError(null);
        }}
      />

      <form className="authForm" onSubmit={handleSubmit}>
        {error ? (
          <p className="authFormError" role="alert">
            {error}
          </p>
        ) : null}

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="username"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            minLength={4}
            autoComplete="current-password"
          />
        </label>

        <button type="submit">Sign in</button>
      </form>
    </>
  );
};

export default LoginForm;
