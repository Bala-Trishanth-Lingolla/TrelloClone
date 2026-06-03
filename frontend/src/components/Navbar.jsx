import { Search, Bell, User, Menu } from "lucide-react";
import { motion } from "framer-motion";

const Navbar = ({ searchBoard }) => {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="
        sticky top-0 z-50
        backdrop-blur-xl
        bg-neutral-950/70
        border-b border-white/10
        px-4 md:px-8
        h-16
        flex items-center justify-between
      "
    >
      {/* Left */}
      <div className="flex items-center gap-3">
        {/* Mobile Menu */}
        <button className="md:hidden p-2 rounded-lg hover:bg-white/5 transition">
          <Menu size={20} />
        </button>

        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div
            className="
              w-10 h-10
              rounded-xl
              bg-gradient-to-br
              from-blue-500
              via-indigo-500
              to-purple-500
              flex items-center justify-center
              shadow-lg shadow-blue-500/20
            "
          >
            <span className="font-bold text-white text-lg">T</span>
          </div>

          <div className="hidden sm:block">
            <h1 className="font-semibold text-lg text-white">
              Trello Clone
            </h1>
            <p className="text-xs text-neutral-400">
              Project Workspace
            </p>
          </div>
        </motion.div>
      </div>

      {/* Search */}
      <motion.div
        whileFocus={{ scale: 1.02 }}
        className="
          hidden md:flex
          items-center
          relative
          max-w-md
          w-full
          mx-8
        "
      >
        <Search
          size={18}
          className="absolute left-4 text-neutral-500"
        />

        <input
          type="text"
          placeholder="Search boards..."
          onChange={searchBoard}
          className="
            w-full
            pl-11
            pr-4
            py-2.5
            rounded-2xl
            bg-white/[0.04]
            border border-white/10
            outline-none
            text-sm
            transition-all duration-300
            focus:border-blue-500/50
            focus:bg-white/[0.07]
            focus:shadow-lg
            focus:shadow-blue-500/10
          "
        />
      </motion.div>

      {/* Right */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Search Icon Mobile */}
        <button
          className="
            md:hidden
            p-2
            rounded-xl
            hover:bg-white/5
            transition
          "
        >
          <Search size={20} />
        </button>

        {/* Notification */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="
            relative
            p-2.5
            rounded-xl
            bg-white/[0.03]
            hover:bg-white/[0.07]
            transition
          "
        >
          <Bell size={20} />

          <span
            className="
              absolute
              top-1.5
              right-1.5
              w-2.5
              h-2.5
              rounded-full
              bg-red-500
            "
          />
        </motion.button>

        {/* Profile */}
        <motion.div
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="
            w-11
            h-11
            rounded-2xl
            bg-gradient-to-br
            from-blue-500
            to-indigo-600
            flex items-center justify-center
            cursor-pointer
            shadow-lg
            shadow-blue-500/20
          "
        >
          <User size={18} />
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;