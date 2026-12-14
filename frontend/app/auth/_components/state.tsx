"use client";

import { useAuthState } from "@/store/useAuthState";
import Register from "./register";
import Login from "./login";
import Verify from "./verify";
import ForgotPassword from "./forgot-password";

const State = () => {
  const { authState } = useAuthState();

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#0e1621] text-white selection:bg-[#5288c1] selection:text-white">
      {/* Background glow effects */}
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-[#5288c1]/10 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] h-[600px] w-[600px] rounded-full bg-[#8774e1]/10 blur-[120px]" />

      {/* Form Container */}
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-[#17212b]/95 p-8 shadow-[0_8px_30px_rgb(0,0,0,0.12)] backdrop-blur-xl border border-white/[0.05]">
        {authState === "register" && <Register />}
        {authState === "login" && <Login />}
        {authState === "verify" && <Verify />}
        {authState === "forgot-password" && <ForgotPassword />}
      </div>
    </div>
  );
};

export default State;
