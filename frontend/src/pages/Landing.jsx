import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

const Landing = () => {
  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-white overflow-hidden">

      {/* Background Blur */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[180px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[180px]" />
      </div>

      {/* Navbar */}
      <nav className="h-20 px-6 md:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="
              w-10 h-10
              rounded-xl
              bg-gradient-to-br
              from-blue-500
              to-indigo-600
              flex items-center justify-center
              font-bold
            "
          >
            T
          </div>

          <h1 className="font-semibold text-lg">
            Trello Clone
          </h1>
        </div>

        <Link
          to="/login"
          className="
            px-5 py-2
            rounded-xl

            bg-white/5
            border border-white/10

            hover:bg-white/10

            transition
          "
        >
          Login
        </Link>
      </nav>

      {/* Hero */}
      <section
        className="
          max-w-7xl
          mx-auto

          px-6 md:px-12

          min-h-[calc(100vh-80px)]

          flex
          flex-col
          lg:flex-row

          items-center
          justify-center

          gap-20
        "
      >
        {/* Left */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="flex-1"
        >
          <div
            className="
              inline-flex
              items-center
              gap-2

              px-4 py-2

              rounded-full

              border border-white/10
              bg-white/[0.03]

              text-sm
              text-neutral-300

              mb-6
            "
          >
            🚀 Modern Project Management
          </div>

          <h1
            className="
              text-5xl
              md:text-7xl

              font-bold

              leading-tight
            "
          >
            Manage Your
            <span
              className="
                block

                bg-gradient-to-r
                from-blue-400
                via-indigo-400
                to-purple-400

                bg-clip-text
                text-transparent
              "
            >
              Projects Better
            </span>
          </h1>

          <p
            className="
              mt-6

              text-lg
              text-neutral-400

              max-w-xl
            "
          >
            Organize tasks, track progress,
            collaborate with teams and stay
            productive with a modern Kanban
            workspace.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/boards"
              className="
                group

                px-6 py-3

                rounded-2xl

                bg-gradient-to-r
                from-blue-500
                to-indigo-600

                flex items-center gap-2

                hover:scale-105

                transition
              "
            >
              Get Started

              <ArrowRight
                size={18}
                className="
                  group-hover:translate-x-1
                  transition
                "
              />
            </Link>

            <button
              className="
                px-6 py-3

                rounded-2xl

                border border-white/10
                bg-white/[0.03]

                hover:bg-white/[0.06]

                transition
              "
            >
              Learn More
            </button>
          </div>

          {/* Features */}
          <div className="mt-12 flex flex-col gap-3">
            {[
              "Kanban Boards",
              "Task Management",
              "Real-Time Updates",
            ].map((item) => (
              <div
                key={item}
                className="
                  flex
                  items-center
                  gap-3

                  text-neutral-300
                "
              >
                <CheckCircle2
                  size={18}
                  className="text-green-400"
                />

                {item}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.7,
          }}
          className="flex-1"
        >
          <div
            className="
              rounded-3xl

              border border-white/10

              bg-white/[0.03]

              backdrop-blur-xl

              p-6

              shadow-2xl
            "
          >
            {/* Mock Dashboard */}
            <div className="flex gap-4 overflow-hidden">
              {["To Do", "In Progress", "Done"].map(
                (column) => (
                  <div
                    key={column}
                    className="
                      flex-1

                      min-w-[150px]

                      bg-black/20

                      rounded-2xl

                      p-4
                    "
                  >
                    <h3 className="font-semibold mb-4">
                      {column}
                    </h3>

                    <div className="space-y-3">
                      <div className="h-16 rounded-xl bg-white/5" />
                      <div className="h-20 rounded-xl bg-white/5" />
                      <div className="h-14 rounded-xl bg-white/5" />
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Landing;