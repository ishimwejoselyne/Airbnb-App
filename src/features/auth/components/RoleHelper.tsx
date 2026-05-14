import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import { DEMO_LOGIN_PASSWORD } from "../demoAccounts";
import { useAuth } from "../hooks/useAuth";

const RoleHelper = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  const quickLogin = (email: string) => {
    const ok = login(email, DEMO_LOGIN_PASSWORD);
    if (!ok) {
      toast.error("Quick login failed");
      return;
    }
    toast.success("Signed in");
    setOpen(false);
    navigate("/dashboard", { replace: true });
  };

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    };

    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        top: 12,
        right: 12,
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
      }}
    >
      <button
        aria-expanded={open}
        aria-label="Open quick demo login menu"
        onClick={() => setOpen((s) => !s)}
        style={{
          width: 40,
          height: 36,
          borderRadius: 8,
          border: "1px solid #e6e6e6",
          background: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
        }}
      >
        <span style={{ display: "block", width: 18 }}>
          <span
            style={{
              display: "block",
              height: 2,
              background: "#333",
              marginBottom: 4,
              borderRadius: 2,
            }}
          />
          <span
            style={{
              display: "block",
              height: 2,
              background: "#333",
              marginBottom: 4,
              borderRadius: 2,
            }}
          />
          <span
            style={{
              display: "block",
              height: 2,
              background: "#333",
              borderRadius: 2,
            }}
          />
        </span>
      </button>

      {open && (
        <div
          role="menu"
          style={{
            marginLeft: 8,
            minWidth: 200,
            background: "#ffffff",
            border: "1px solid #eee",
            padding: 8,
            borderRadius: 8,
            boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
            display: "flex",
            flexDirection: "column",
            gap: 6,
          }}
        >
          <span style={{ fontSize: 11, color: "#666", padding: "0 4px 4px" }}>
            Demo password: {DEMO_LOGIN_PASSWORD}
          </span>
          <button type="button" onClick={() => quickLogin("admin@demo.airbnb")}>
            Admin
          </button>
          <button type="button" onClick={() => quickLogin("host@demo.airbnb")}>
            Host
          </button>
          <button type="button" onClick={() => quickLogin("guest@demo.airbnb")}>
            Guest
          </button>
        </div>
      )}
    </div>
  );
};

export default RoleHelper;
