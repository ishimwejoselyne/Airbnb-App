import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

import { ROLE_LABELS } from "../permissions";
import type { User } from "../types";
import { defaultAvatarForRole } from "../utils/defaultAvatars";

type DashboardHostProfileProps = {
  user: User;
};

const DashboardHostProfile = ({ user }: DashboardHostProfileProps) => {
  const avatarSrc = user.avatar ?? defaultAvatarForRole(user.role);
  const displayName = user.name.trim() || user.email.split("@")[0] || "User";

  return (
    <section className="airHostProfile" aria-label="Your host profile">
      <div className="airHostProfileAvatarWrap">
        <img
          className="airHostProfileAvatar"
          src={avatarSrc}
          alt=""
          width={88}
          height={88}
        />
      </div>
      <div className="airHostProfileBody">
        <p className="airHostProfileEyebrow">{ROLE_LABELS[user.role]} dashboard</p>
        <h2 className="airHostProfileName">{displayName}</h2>
        <p className="airHostProfileEmail">{user.email}</p>
        <div className="airHostProfileActions">
          <Link className="airHostProfileLink" to="/account">
            <FaUserCircle aria-hidden="true" />
            View full profile
          </Link>
          <Link className="airHostProfileLinkSecondary" to="/account/edit">
            Edit profile
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DashboardHostProfile;
