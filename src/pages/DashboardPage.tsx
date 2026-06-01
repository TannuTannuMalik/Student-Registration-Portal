// =============================================
// pages/DashboardPage.tsx — Protected Dashboard
// =============================================

interface Props {
  username: string;
  onLogout: () => void;
}

/**
 * Simple protected view shown after successful authentication.
 * In a full app, this would load student data from the server
 * using the stored JWT token.
 */
const DashboardPage = ({ username, onLogout }: Props) => {
  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-card">
        <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🎉</div>
        <h2>You're In!</h2>
        <p>
          Welcome, <strong>{username}</strong>. Your login was verified
          securely using JWT authentication.
        </p>
        <button className="btn-secondary" onClick={onLogout}>
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default DashboardPage;
