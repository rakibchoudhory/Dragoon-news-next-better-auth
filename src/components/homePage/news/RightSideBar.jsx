'use client'
import { authClient } from "@/lib/auth-client";
import React from "react";
import { FaGithub, FaGoogle } from "react-icons/fa";

const RightSideBar = () => {

  const handleGoogleSignIn = async() => {
     const data = await authClient.signIn.social({
    provider: "google",
  });
  console.log(data , "data");
  }
  const handleGitHubSignIn = async() => {
     const data = await authClient.signIn.social({
        provider: "github"
    })
  }

  return (
    <div>
        <h2 className="mb-4 font-bold text-md">Login with</h2>
      <div className="flex flex-col gap-2">
        <button className="btn border-blue-500 text-blue-500" onClick={handleGoogleSignIn}>
          <FaGoogle />
          Login With google
        </button>
        <button className="btn" onClick={handleGitHubSignIn}>
          <FaGithub />
          Login With gitHub
        </button>
      </div>
    </div>
  );
};

export default RightSideBar;
