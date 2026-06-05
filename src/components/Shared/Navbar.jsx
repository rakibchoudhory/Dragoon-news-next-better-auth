import Image from "next/image";
import Link from "next/link";
import React from "react";
import userAvater from "@/assets/user.png";
import NavLink from "./NavLink";

const Navbar = () => {
  const default_category_id = "01" ;
  return (
    <div className="flex justify-between gap-4 mt-5 w-11/12 mx-auto">
        <div></div>
      <ul className="flex justify-center items-center gap-5">
        <li>
          <NavLink href={`/category/${default_category_id}`}>Home</NavLink>
        </li>
        <li>
          <NavLink href={"/about-us"}>About</NavLink>
        </li>
        <li>
          <NavLink className={'text-fuchsia-800'} href={"/career"}>Career</NavLink>
        </li>
      </ul>

      <div className="flex gap-4 justify-end ">
        <Image src={userAvater} alt="User avaar" width={40} height={40}></Image>
        <button className="px-5  bg-gray-900 text-white rounded-xl">
         <Link href={"/login"}>Login</Link>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
