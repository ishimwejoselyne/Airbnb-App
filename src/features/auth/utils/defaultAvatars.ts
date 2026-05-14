import type { UserRole } from "../types";

const AVATAR_BY_ROLE: Record<UserRole, string> = {
  ADMIN:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=256&h=256&q=80",
  HOST: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=256&h=256&q=80",
  GUEST:
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=256&h=256&q=80",
};

export function defaultAvatarForRole(role: UserRole): string {
  return AVATAR_BY_ROLE[role];
}
