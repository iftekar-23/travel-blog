"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function handleRegister(e) {
    e.preventDefault();
    const res = await fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();

    if (res.ok) {
      alert("Registration successful");
      router.push("/login");
    } else {
      alert(data.error);
    }
  }

  return (
    <div className="max-w-md mx-auto mt-14 p-6 shadow-lg border rounded-lg">
      <h1 className="text-3xl font-bold mb-6 text-center">Register</h1>

      <form onSubmit={handleRegister} className="space-y-4">
        <input type="text" placeholder="Full Name" className="w-full border p-3 rounded" required onChange={(e) => setName(e.target.value)} />
        <input type="email" placeholder="Email" className="w-full border p-3 rounded" required onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" className="w-full border p-3 rounded" required onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700">Register</button>
      </form>

      <p className="mt-4 text-center">
        Already have an account? <a href="/login" className="text-blue-600 underline">Login</a>
      </p>
    </div>
  );
}
