"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function AddBlogPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    shortDesc: "",
    fullDesc: "",
    price: "",
    date: "",
    priority: "",
    image: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("/api/blogs", form);
      if (res.status === 201) {
        toast.success("Blog added!");
        router.push("/blogs");
      }
    } catch (err) {
      toast.error("Failed to add blog");
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className="text-3xl font-bold text-blue-600 mb-6">Add Blog</h1>

      <form
        onSubmit={handleSubmit}
        className="grid gap-3 bg-white p-6 rounded-xl shadow"
      >
        <input name="title" placeholder="Title" onChange={handleChange} className="border p-3 rounded" />
        <input name="shortDesc" placeholder="Short Description" onChange={handleChange} className="border p-3 rounded" />
        <textarea name="fullDesc" placeholder="Full Description" onChange={handleChange} className="border p-3 rounded" />

        <input name="price" placeholder="Price" type="number" onChange={handleChange} className="border p-3 rounded" />
        <input name="date" type="date" onChange={handleChange} className="border p-3 rounded" />
        <input name="priority" placeholder="Priority (1-10)" onChange={handleChange} className="border p-3 rounded" />
        <input name="image" placeholder="Image URL (optional)" onChange={handleChange} className="border p-3 rounded" />

        <button className="bg-blue-600 text-white py-3 rounded">Add Blog</button>
      </form>
    </div>
  );
}
