"use client";

import React from "react";
import { signIn, signOut, useSession } from "next-auth/react";

export default function LoginPage() {
  const { data: session } = useSession();

  return (
    <div>
      {session ? (
        <>
          <p>Welcome {session.user?.name}</p>
          <button onClick={() => signOut()}>Logout</button>
        </>
      ) : (
        <button
          onClick={() => signIn("google")}
          className="rounded-md bg-blue-500 text-white px-4 py-2 hover:bg-blue-600 transition-all duration-300 cursor-pointer font-medium shadow-lg"
        >
          Login with Google
        </button>
      )}
    </div>
  );
}
