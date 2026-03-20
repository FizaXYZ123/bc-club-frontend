import React, { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";

const Home = () => {
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage(`User Created: ${form.fullName}`);
  };

  // 🔥 Google Login Function
const handleGoogleLogin = async (idToken) => {
  try {
    const res = await fetch("http://localhost:1337/api/google-login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken }),
    });

    const data = await res.json();

    console.log(data);

    // ✅ CASE 1: Verification required
    if (data.message && !data.jwt) {
      alert(data.message); // "Please verify your email"
      return;
    }

    // ✅ CASE 2: Already verified → login
    if (data.jwt) {
      localStorage.setItem("token", data.jwt);
      alert("Login successful!");
    } else {
      alert("Something went wrong");
    }

  } catch (error) {
    console.error("Google Login Failed:", error);
  }
};

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold mb-6 text-center">Create User</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={form.fullName}
            onChange={handleChange}
            className="w-full border p-3 rounded-xl"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-3 rounded-xl"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full border p-3 rounded-xl"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white rounded-xl py-3 text-lg"
          >
            Create Account
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center text-sm text-gray-700">{message}</p>
        )}
      </div>

      <br /><br />

      {/* ⭐ Google Button */}
      <GoogleLogin
        onSuccess={(credentialResponse) => {
          const idToken = credentialResponse.credential;
          handleGoogleLogin(idToken);
        }}
        onError={() => {
          console.log("Login Failed");
        }}
      />
    </>
  );
};

export default Home;
