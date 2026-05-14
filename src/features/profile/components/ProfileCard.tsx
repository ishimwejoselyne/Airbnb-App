import type { ReactNode } from "react";

type ProfileCardProps = {
  title: string;
  children: ReactNode;
};

const ProfileCard = ({ title, children }: ProfileCardProps) => {
  return (
    <article className="accountCard">
      <h2>{title}</h2>
      {children}
    </article>
  );
};

export default ProfileCard;
