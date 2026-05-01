import Link from "next/link";
import React from "react";
import SignOutBtn from "./SignOutBtn";

const Navbar = () => {
  return (
    <div className="flex justify-between gap-4 p-4 border-b shadow rounded-lg">
      <h2 className="text-2xl font-bold">Authentication</h2>
      <ul className="flex gap-4">
        <li>
          <Link href={"/"}>Home</Link>
        </li>
        <li>
          <Link href={"/server-action"}>Server Action</Link>
        </li>
        <li>
          <Link href={"/signin"}>Sign In</Link>
        </li>
        <li>
          <Link href={"/signup"}>Sign up</Link>
        </li>
      </ul>
      <ul>
        <li>
          <SignOutBtn />
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
