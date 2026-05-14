import { useRef, useState, type CSSProperties, type FormEvent } from "react";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import toast from "react-hot-toast";
import {
  FaCalendarAlt,
  FaCamera,
  FaCheckCircle,
  FaImage,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { useAuth } from "../../auth/hooks/useAuth";
import type { User } from "../../auth/types";
import { defaultAvatarForRole } from "../../auth/utils/defaultAvatars";

type EditProfileFormProps = {
  user: User;
};

const readImageFile = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Please choose an image file."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.readAsDataURL(file);
  });

const EditProfileForm = ({ user }: EditProfileFormProps) => {
  const { updateProfile } = useAuth();
  const headerInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone ?? "");
  const [bio, setBio] = useState(user.bio ?? "");
  const [avatar, setAvatar] = useState(
    () => user.avatar ?? defaultAvatarForRole(user.role)
  );
  const [headerImage, setHeaderImage] = useState(user.headerImage ?? "");

  const previewAvatar =
    avatar.trim() || defaultAvatarForRole(user.role);
  const joinedLabel = user.joinedAt
    ? dayjs(user.joinedAt).format("MMM YYYY")
    : "May 2026";

  const coverStyle: CSSProperties = headerImage.trim()
    ? {
        backgroundImage: `url(${headerImage.trim()})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : {};

  const onHeaderFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const dataUrl = await readImageFile(file);
      setHeaderImage(dataUrl);
      toast.success("Header updated (preview — save to keep)");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not use that image");
    }
  };

  const onAvatarFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const dataUrl = await readImageFile(file);
      setAvatar(dataUrl);
      toast.success("Photo updated (preview — save to keep)");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not use that image");
    }
  };

  const promptHeaderUrl = () => {
    const next = window.prompt("Paste header image URL", headerImage.trim());
    if (next === null) return;
    setHeaderImage(next.trim());
  };

  const promptAvatarUrl = () => {
    const next = window.prompt("Paste profile photo URL", avatar.trim());
    if (next === null) return;
    setAvatar(next.trim());
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const saved = updateProfile({
      name: name.trim() || user.name,
      phone: phone.trim(),
      bio: bio.trim(),
      avatar: avatar.trim(),
      headerImage: headerImage.trim(),
    });
    if (!saved) {
      toast.error(
        "Could not save: the profile data is too large for browser storage (often happens with huge photos). Use a smaller image or paste an image URL instead."
      );
      return;
    }
    toast.success("Profile updated");
  };

  return (
    <div className="profileEditPage">
      <section className="profileHeroCard" aria-label="Profile header">
        <div className="profileHeroCover" style={coverStyle}>
          <input
            ref={headerInputRef}
            type="file"
            accept="image/*"
            className="profileHeroFileInput"
            onChange={(e) => {
              void onHeaderFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <div className="profileHeroCoverActions">
            <button
              type="button"
              className="profileHeroUrlBtn"
              onClick={promptHeaderUrl}
            >
              Paste URL
            </button>
            <button
              type="button"
              className="profileHeroUploadBtn"
              onClick={() => headerInputRef.current?.click()}
            >
              <FaImage aria-hidden />
              Upload header
            </button>
          </div>
        </div>

        <div className="profileHeroBody">
          <div className="profileHeroAvatarWrap">
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              className="profileHeroFileInput"
              onChange={(e) => {
                void onAvatarFile(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <img
              className="profileHeroAvatar"
              src={previewAvatar}
              alt=""
              width={112}
              height={112}
            />
            <button
              type="button"
              className="profileHeroCameraBtn"
              title="Change profile photo"
              onClick={() => avatarInputRef.current?.click()}
              onContextMenu={(e) => {
                e.preventDefault();
                promptAvatarUrl();
              }}
            >
              <FaCamera aria-hidden />
            </button>
          </div>

          <div className="profileHeroMeta">
            <span className="profileHeroNameRow">
              <span className="profileHeroName">
                {name.trim() || user.name}
              </span>
              <FaCheckCircle
                className="profileHeroVerified"
                aria-label="Verified"
                title="Verified"
              />
            </span>
            <span className="profileHeroMetaSep" aria-hidden>
              |
            </span>
            <span className="profileHeroMetaItem">
              <FaMapMarkerAlt className="profileHeroPin" aria-hidden />
              Profile
            </span>
            <span className="profileHeroMetaSep" aria-hidden>
              |
            </span>
            <span className="profileHeroMetaItem">
              <FaCalendarAlt className="profileHeroCal" aria-hidden />
              Joined {joinedLabel}
            </span>
          </div>
          <p className="profileHeroHint">
            Right-click the camera button to paste a photo URL.
          </p>
        </div>
      </section>

      <section className="profileDetailsCard">
        <h2 className="profileDetailsTitle">Details</h2>

        <form className="profileDetailsForm" onSubmit={handleSubmit}>
          <div className="profileDetailsGrid">
            <label className="profileDetailsField">
              <span className="profileDetailsLabel">
                Name <span className="profileDetailsRequired">*</span>
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                maxLength={80}
                required
              />
            </label>

            <label className="profileDetailsField">
              <span className="profileDetailsLabel">
                Phone <span className="profileDetailsRequired">*</span>
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1-555-0000"
                required
              />
            </label>

            <label className="profileDetailsField">
              <span className="profileDetailsLabel">Email</span>
              <input type="email" value={user.email} readOnly disabled />
            </label>

            <label className="profileDetailsField profileDetailsFieldFull">
              <span className="profileDetailsLabel">Bio</span>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell guests a little about you…"
                rows={4}
                maxLength={2000}
              />
            </label>
          </div>

          <div className="profileDetailsActions">
            <button type="submit" className="profileDetailsSaveBtn">
              Save changes
            </button>
            <button
              type="button"
              className="profileDetailsResetPhotoBtn"
              onClick={() => {
                setAvatar("");
                setHeaderImage("");
                toast.success("Photos cleared in form — save to apply");
              }}
            >
              Reset photos to defaults
            </button>
          </div>
        </form>
      </section>

      <p className="authSwitch profileEditBackLink">
        <Link to="/account">Back to profile</Link>
      </p>
    </div>
  );
};

export default EditProfileForm;
