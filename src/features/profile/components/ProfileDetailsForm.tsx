import { Link } from "react-router-dom";

import { PERMISSION_LABELS, ROLE_LABELS } from "../../auth/permissions";
import type { Permission, User } from "../../auth/types";
import { defaultAvatarForRole } from "../../auth/utils/defaultAvatars";

type ProfileDetailsFormProps = {
  user: User;
  permissions: Permission[];
};

const ProfileDetailsForm = ({ user, permissions }: ProfileDetailsFormProps) => {
  const avatarSrc = user.avatar ?? defaultAvatarForRole(user.role);

  return (
    <section className="authPanel profileViewPanel">
      <p className="eyebrow">Overview</p>
      <h1>Your profile</h1>
      <p className="profileEditLead">
        This is what other screens use for your name and photo. Use edit profile to change
        them.
      </p>

      <div className="profileEditPreview">
        <img src={avatarSrc} alt="" width={96} height={96} />
        <div>
          <strong>{user.name}</strong>
          <span className="accountMuted">{ROLE_LABELS[user.role]}</span>
        </div>
      </div>

      <form
        className="authForm profileViewForm"
        aria-label="Profile details (read-only)"
        onSubmit={(e) => e.preventDefault()}
      >
        <label>
          Display name
          <input type="text" value={user.name} readOnly tabIndex={-1} />
        </label>
        <label>
          Email
          <input type="email" value={user.email} readOnly tabIndex={-1} />
        </label>
        <label>
          Profile photo URL
          <input type="url" value={avatarSrc} readOnly tabIndex={-1} />
        </label>
        <label>
          Permissions
          <textarea
            readOnly
            tabIndex={-1}
            rows={3}
            value={permissions.map((p) => PERMISSION_LABELS[p]).join(", ")}
          />
        </label>
      </form>

      <p className="profileViewActions">
        <Link className="primaryLink" to="/account/edit">
          Edit profile
        </Link>
        <Link className="profileEditSecondaryLink" to="/dashboard">
          Back to dashboard
        </Link>
      </p>
    </section>
  );
};

export default ProfileDetailsForm;
