import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";
import type { UserRole } from "../types";

const RegisterForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("host@demo.airbnb");
  const [password, setPassword] = useState("demo");
  const [role, setRole] = useState<UserRole>("HOST");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    register({ name, email, password, role });
    navigate("/dashboard", { replace: true });
  };

  return (
    <form className="authForm" onSubmit={handleSubmit}>
      <label>
        Full name
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter host name"
          required
        />
      </label>

      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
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
        />
      </label>

      <label>
        Role
        <select
          value={role}
          onChange={(event) => setRole(event.target.value as UserRole)}
        >
          <option value="GUEST">Guest</option>
          <option value="HOST">Host</option>
          <option value="ADMIN">Admin</option>
        </select>
      </label>

      <button type="submit">Create account</button>
    </form>
  );
};

export default RegisterForm;
