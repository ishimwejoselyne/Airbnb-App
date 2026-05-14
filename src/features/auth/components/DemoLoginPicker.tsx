import { DEMO_ACCOUNTS, DEMO_LOGIN_PASSWORD } from "../demoAccounts";

type DemoLoginPickerProps = {
  onSelectAccount: (email: string) => void;
};

const DemoLoginPicker = ({ onSelectAccount }: DemoLoginPickerProps) => {
  return (
    <div className="demoLoginSection" aria-label="Role-based demo accounts">
      <p className="demoLoginHeading">
        Demo accounts by role — password for each:{" "}
        <code className="demoLoginCode">{DEMO_LOGIN_PASSWORD}</code>{" "}
        <span className="demoLoginLegacy">(legacy: password)</span>
      </p>
      <div className="demoAccountGrid">
        {DEMO_ACCOUNTS.map((acc) => (
          <button
            key={acc.email}
            type="button"
            className={`demoAccountCard demoAccountCard--${acc.role.toLowerCase()}`}
            onClick={() => onSelectAccount(acc.email)}
          >
            <span className="demoRoleBadge">{acc.role}</span>
            <strong className="demoAccountName">{acc.displayName}</strong>
            <span className="demoAccountEmail">{acc.email}</span>
            <span className="demoAccountSummary">{acc.summary}</span>
            <span className="demoAccountUse">Use this account →</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default DemoLoginPicker;
