"use client";
import { useEffect, useState } from "react";
import { getUserData } from "@/services/auth.service";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUserData().then((res) => {
      setUser(res.data.data);
    });
  }, []);

  return (
    <>
    <h1>
      Welcome, {user?.name}
    </h1>

    
    </>
    
  );
}
