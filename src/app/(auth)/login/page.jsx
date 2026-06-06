"use client";
import React, { useState } from "react";
import { Check } from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
const LoginPage = () => {
  const [isShowP, setIsShowp] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    // const formData = new FormData(e.currentTarget);

    // const email = formData.get("email");
    // const password = formData.get("password");
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(email, password);

    const { data, error } = await authClient.signIn.email({
      email: email, // required
      password: password, // required
      rememberMe: true,
      callbackURL: "/",
    });
    console.log(data, error);
  };

  return (
    <div className="w-11/12 mx-auto flex justify-center items-center mt-10">
      <Form
        className="flex w-96 flex-col gap-4 "
        render={(props) => <form {...props} data-custom="foo" />}
        onSubmit={handleLogin}
      >
        <h2 className="text-2xl font-bold">Login Your Account</h2>
        <TextField
          isRequired
          name="email"
          type="email"
          validate={(value) => {
            if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
              return "Please enter a valid email address";
            }
            return null;
          }}
        >
          <Label>Email</Label>
          <Input name="email" placeholder="john@example.com" />
          <FieldError />
        </TextField>
        <TextField
          isRequired
          minLength={8}
          name="password"
          type="password"
          validate={(value) => {
            if (value.length < 8) {
              return "Password must be at least 8 characters";
            }
            if (!/[A-Z]/.test(value)) {
              return "Password must contain at least one uppercase letter";
            }
            if (!/[0-9]/.test(value)) {
              return "Password must contain at least one number";
            }
            return null;
          }}
        >
          <Label>Password</Label>
          <Input
            type={isShowP ? "text" : "password"}
            name="password"
            placeholder="Enter your password"
          />

          <span onClick={() => setIsShowp(!isShowP)}>
           {
            isShowP ?  <FaEye></FaEye> : <FaEyeSlash />
           }
          </span>

          <Description>
            Must be at least 8 characters with 1 uppercase and 1 number
          </Description>
          <FieldError />
        </TextField>

        <div className="flex gap-2">
          <Button type="submit">
            <Check />
            Login
          </Button>
          <Button type="reset" variant="secondary">
            Reset
          </Button>
        </div>
        <p>
          Don't have an accout?{" "}
          <Link className="text-red-500" href={"/register"}>
            Register{" "}
          </Link>{" "}
        </p>
      </Form>
    </div>
  );
};

export default LoginPage;
