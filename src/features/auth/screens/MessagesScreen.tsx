import { Link } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

import "../../listings/screens/ListingsScreen.css";

const MessagesScreen = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <main className="listingsPage">
      <section className="listingsShell hubScreen">
        <header className="listingsHero">
          <p className="eyebrow">Inbox</p>
          <h1>Messages</h1>
          <p className="heroCopy">
            {isAuthenticated
              ? `Hi ${user?.name.trim() || user?.email.split("@")[0] || "there"} — your conversations with hosts will appear here.`
              : "Log in to message hosts and get trip updates."}
          </p>
          {!isAuthenticated && (
            <p>
              <Link className="primaryLink" to="/login">
                Log in
              </Link>
            </p>
          )}
        </header>

        <div className="emptyState hubEmpty">
          <h2>No messages yet</h2>
          <p>When you contact a host or receive replies, they will show up in this inbox.</p>
        </div>
      </section>
    </main>
  );
};

export default MessagesScreen;
