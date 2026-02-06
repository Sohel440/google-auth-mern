import React from "react";
import { FcGoogle } from "react-icons/fc";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";

const Login = () => {
  const responseGoogle = async (authResult) => {
    try {
      console.log("Google auth result:", authResult);

      if (!authResult.code) return;

      const { data } = await axios.get(
        `http://localhost:8000/auth/google?code=${authResult.code}`
      );

      console.log("Backend response:", data);
    } catch (error) {
      console.error(
        "Error while requesting google code:",
        error.response?.data || error.message
      );
    }
  };

  const googleLogin = useGoogleLogin({
    flow: "auth-code",
    onSuccess: responseGoogle,
    onError: (err) => console.error("Google error:", err),
  });

  return (
    <div className="flex items-center justify-center min-h-screen">
      <button
        onClick={googleLogin}
        className="flex items-center gap-2 text-xl border px-4 py-2 rounded"
      >
        <FcGoogle className="text-3xl" />
        Login with Google
      </button>
    </div>
  );
};

export default Login;
