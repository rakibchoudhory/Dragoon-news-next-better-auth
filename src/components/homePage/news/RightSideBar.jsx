import React from "react";
import { FaGithub, FaGoogle } from "react-icons/fa";

const RightSideBar = () => {
  return (
    <div>
        <h2 className="mb-4 font-bold text-md">Login with</h2>
      <div className="flex flex-col gap-2">
        <button className="btn border-blue-500 text-blue-500">
          <FaGoogle />
          Login With google
        </button>
        <button className="btn">
          <FaGithub />
          Login With gitHub
        </button>
      </div>
    </div>
  );
};

export default RightSideBar;
