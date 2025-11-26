"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function handleLogin(e) {
    e.preventDefault();
    const result = await signIn("credentials", {
      redirect: false,
      email,
      password
    });

    if (!result.error) {
      router.push("/");
    } else {
      alert(result.error);
    }
  }

  return (
    <div className="max-w-md mx-auto mt-14 p-6 shadow-lg border rounded-lg">
      <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>

      <form onSubmit={handleLogin} className="space-y-4">
        <input type="email" placeholder="Email" className="w-full border p-3 rounded" required onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" className="w-full border p-3 rounded" required onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700">Login</button>
      </form>

      <button onClick={() => signIn("google")} className="w-full mt-4 bg-red-500 text-white py-3 rounded hover:bg-red-600">
        Login With Google
      </button>

      <p className="mt-4 text-center">
        Do not  have an account? <a href="/register" className="text-blue-600 underline">Register</a>
      </p>
    </div>
  );
}
