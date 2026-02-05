"use client";
import { useState } from "react";
import { registerUser } from "@/services/auth.service";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    mobile: "",
    mobile_country_code: "971",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, value);
    });

    try {
      const res = await registerUser(formData);

      localStorage.setItem("token", res.data.data.token);

      router.push("/auth/verify");
    } catch (err) {
      console.log(err.response?.data); // 👈 مهم للديبج
    }
  };

  return (
    <form onSubmit={handleSubmit} className="container mt-5">

      <input
        placeholder="Name"
        onChange={e => setForm({...form, name: e.target.value})}
      />

      <input
        placeholder="Email"
        onChange={e => setForm({...form, email: e.target.value})}
      />

      <input
        placeholder="Mobile"
        onChange={e => setForm({...form, mobile: e.target.value})}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setForm({...form, password: e.target.value})}
      />

      <input
        type="password"
        placeholder="Confirm Password"
        onChange={e => setForm({...form, password_confirmation: e.target.value})}
      />

      <input
        placeholder="Country Code"
        defaultValue="971"
        onChange={e => setForm({...form, mobile_country_code: e.target.value})}
      />

      <button className="btn btn-primary mt-3">Register</button>
    </form>
  );
}
