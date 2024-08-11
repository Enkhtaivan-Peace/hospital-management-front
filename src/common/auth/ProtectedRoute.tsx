"use client";
import { useSession } from "next-auth/react";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { data: session, status: sessionStatus } = useSession();

  if (sessionStatus === "loading") {
    return (
      <div className="container mx-auto">
        <div className="flex justify-center mt-96">
          <p>Уншиж байна ...</p>
        </div>
      </div>
    );
  }
  if (sessionStatus === "unauthenticated") {
    return (
      <div className="container mx-auto ">
        <div className="flex flex-col w-full mt-20 text-center">
          <p className="text-danger">Нэвтэрнэ үү!</p>
          <Link
            href="/login"
            className=" text-rose-500 underline underline-offset-4"
          >
            Нэвтрэх хуудас руу буцах
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export default ProtectedRoute;
