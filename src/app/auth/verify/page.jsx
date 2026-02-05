"use client";
import { verifyAccount } from "@/services/auth.service";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Verify() {
  const router = useRouter();
  const [code, setCode] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    await verifyAccount(code);

    router.push("/dashboard");
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="123456" onChange={(e)=>setCode(e.target.value)} />
      <button>Verify</button>
    </form>
  );
}
