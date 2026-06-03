import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  function handleLogin() {
    navigate("/boards");
  }

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-white overflow-hidden flex items-center justify-center px-4">

      {/* Background Blur */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[180px]" />

        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[180px]" />
      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.5,
        }}
        className="
          w-full
          max-w-md

          bg-white/[0.03]
          backdrop-blur-xl

          border
          border-white/10

          rounded-3xl

          p-8
        "
      >
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div
            className="
              w-14
              h-14

              rounded-2xl

              bg-gradient-to-br
              from-blue-500
              to-indigo-600

              flex
              items-center
              justify-center

              font-bold
              text-xl
            "
          >
            T
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">
            Welcome Back
          </h1>

          <p className="text-neutral-400 mt-2">
            Sign in to continue managing your projects
          </p>
        </div>

        {/* Form */}
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email Address"
            className="
              w-full
              px-4
              py-3

              rounded-2xl

              bg-white/[0.03]

              border
              border-white/10

              outline-none

              focus:border-blue-500

              transition
            "
          />

          <input
            type="password"
            placeholder="Password"
            className="
              w-full
              px-4
              py-3

              rounded-2xl

              bg-white/[0.03]

              border
              border-white/10

              outline-none

              focus:border-blue-500

              transition
            "
          />

          <button
            onClick={handleLogin}
            className="
              group

              w-full

              py-3

              rounded-2xl

              bg-gradient-to-r
              from-blue-500
              to-indigo-600

              font-medium

              flex
              items-center
              justify-center
              gap-2

              hover:scale-[1.02]

              transition
            "
          >
            Login

            <ArrowRight
              size={18}
              className="
                group-hover:translate-x-1
                transition
              "
            />
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-white/10" />

          <span className="text-neutral-500 text-sm">
            OR
          </span>

          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Social Buttons */}
        <div className="space-y-3">
          <button
            className="
              w-full
              py-3

              rounded-2xl

              border
              border-white/10

              bg-white/[0.03]

              hover:bg-white/[0.05]

              transition
            "
          >
            Continue with Google
          </button>

          <button
            className="
              w-full
              py-3

              rounded-2xl

              border
              border-white/10

              bg-white/[0.03]

              hover:bg-white/[0.05]

              transition
            "
          >
            Continue with GitHub
          </button>
        </div>

        {/* Footer */}
        <p
          className="
            text-center
            text-sm
            text-neutral-500

            mt-6
          "
        >
          Don't have an account?
          <span className="text-blue-400 cursor-pointer ml-1">
            Sign Up
          </span>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;