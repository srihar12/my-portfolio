import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import navigate
import { signUp, logIn } from "../firebase/authService";
import { saveUsername } from "../firebase/firestoreService";

const Login: React.FC = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const navigate = useNavigate(); // ✅ hook to redirect

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isSignup) {
        const userCred = await signUp(email, password);
        await saveUsername(userCred.user.uid, username);
        alert("Signup successful!");
        navigate("/dashboard"); // ✅ redirect after signup
      } else {
        await logIn(email, password);
        alert("Welcome back!");
        navigate("/Dashboard"); // ✅ redirect after login
      }
    } catch (error: any) {
      console.error(error.message);
      alert(error.message);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-500 to-indigo-500">
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          {isSignup ? "Sign Up" : "Login"}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSignup && (
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
              required
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
            required
          />
          <button
            type="submit"
            className="bg-purple-600 text-white font-semibold py-2 rounded-lg hover:bg-purple-700 transition duration-300"
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>
        <p
          onClick={() => setIsSignup(!isSignup)}
          className="text-center text-gray-500 mt-4 cursor-pointer hover:text-purple-600 transition duration-300"
        >
          {isSignup
            ? "Already have an account? Login"
            : "New user? Sign Up"}
        </p>
      </div>
    </div>
  );
};

export default Login;
