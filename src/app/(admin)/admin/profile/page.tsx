"use client";
import Profile from "@/features/admin/screen/Profile";
import React from "react";
import { useSession } from "next-auth/react";
import AdminProfile from "@/features/admin/screen/AdminProfile";

function ProfilePage() {
  const { data: session } = useSession();
  return (
    <div>
      {session?.user?.role === "super-admin" ? <AdminProfile /> : <Profile />}
    </div>
  );
}

export default ProfilePage;
