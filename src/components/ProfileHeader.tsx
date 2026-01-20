"use client";

import Image from "next/image";
import { FaDove } from "react-icons/fa";

type Profile = {
  avatar_url?: string;
  name?: string;
  login?: string;
  bio?: string;
};

export default function ProfileHeader({
  profile,
}: {
  profile?: Profile | null;
}) {
  const hasAvatar =
    typeof profile?.avatar_url === "string" &&
    profile.avatar_url.length > 0;

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      {/* AVATAR */}
      <div
        className="
          relative
          w-24 h-24
          border-2 border-black
          bg-white
          flex items-center justify-center
        "
      >
        {hasAvatar ? (
          <Image
            src={profile!.avatar_url!}
            alt="Dwi-Merajah"
            fill
            sizes="96px"
            className="object-cover"
            priority
          />
        ) : (
          <FaDove size={36} className="text-black" />
        )}
      </div>

      {/* NAME */}
      <div>
        <h1 className="text-2xl leading-none">
          {profile?.name || "Dwi-Merajah"}
        </h1>

        <p className="text-sm uppercase tracking-widest">
          Frontend & Backend Developer
        </p>
      </div>
    </div>
  );
}