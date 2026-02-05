"use client";
import { loginUser } from "@/services/auth.service";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);

    const res = await loginUser(formData);

    localStorage.setItem("token", res.data.data.token);

    router.push("/dashboard");
  };

  return (
    <form onSubmit={submit} className="container mt-5">
      <input onChange={(e)=>setEmail(e.target.value)} />
      <input type="password" onChange={(e)=>setPassword(e.target.value)} />
      <button className="btn btn-primary">Login</button>
    </form>
  );
}
