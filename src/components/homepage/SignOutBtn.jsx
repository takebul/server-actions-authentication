"use client";

import { authClient } from "@/lib/auth-client";
import { Button } from "@heroui/react";
import Link from "next/link";
import React, { useState } from "react";

const SignOutBtn = () => {
  const isSignOutExist = useState(false);
  const { data: session } = authClient.useSession();

  console.log(session);

  const user = session?.user;

  const handleSignOut = () => {
    authClient.signOut();
  };

  return (
    <div className="flex gap-2 items-center">
      <div>{user?.name}</div>
      <Link href={"/signIn"}>
        <Button onClick={handleSignOut} variant="danger">
          Sign Out
        </Button>
      </Link>
    </div>
  );
};

export default SignOutBtn;
