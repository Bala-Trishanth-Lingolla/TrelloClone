import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Trash2,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";

const BoardContainer = ({
  title,
  batches,
  deleteBoard,
  id,
}) => {
  const navigate = useNavigate();

  const totalTasks = batches.reduce(
    (acc, batch) => acc + batch.tasks.length,
    0
  );

  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigate(`/planning/${id}`)}
      className="
        group
        relative
        w-full
        sm:w-[320px]
        min-h-[320px]
        rounded-3xl
        overflow-hidden
        cursor-pointer

        bg-white/[0.03]
        backdrop-blur-xl

        border border-white/10

        transition-all duration-300

        hover:border-blue-500/30
        hover:shadow-2xl
        hover:shadow-blue-500/10
      "
    >
      {/* Top Accent */}
      <div
        className="
          h-1
          w-full
          bg-gradient-to-r
          from-blue-500
          via-indigo-500
          to-purple-500
        "
      />

      <div className="p-5">
        {/* Header */}
        <div className="flex justify-between items-start mb-5">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div
                className="
                  p-2
                  rounded-xl
                  bg-blue-500/20
                  text-blue-400
                "
              >
                
                <LayoutDashboard size={18} />
              </div>

              <h2
                className="
                  text-xl
                  font-semibold
                  text-white
                  line-clamp-1
                "
              >
                {title}
              </h2>
            </div>

            <p className="text-sm text-neutral-400">
              {batches.length} Lists • {totalTasks} Tasks
            </p>
          </div>

          {/* Delete */}
          <motion.button
            whileHover={{
              scale: 1.1,
              rotate: 5,
            }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              deleteBoard(id);
            }}
            className="
              p-2
              rounded-xl
              bg-red-500/10
              text-red-400

              opacity-0
              group-hover:opacity-100

              hover:bg-red-500/20

              transition-all
            "
          >
            <Trash2 size={16} />
          </motion.button>
        </div>

        {/* Lists */}
        <div className="space-y-3">
          {batches.length > 0 ? (
            batches.map((batch) => (
              <motion.div
                key={batch.id}
                whileHover={{ x: 4 }}
                className="
                  flex
                  items-center
                  justify-between

                  p-3

                  rounded-2xl

                  bg-white/[0.03]
                  border border-white/5

                  hover:bg-white/[0.05]

                  transition
                "
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    size={15}
                    className="text-green-400"
                  />

                  <span className="text-sm">
                    {batch.board}
                  </span>
                </div>

                <span
                  className="
                    px-2 py-1
                    rounded-lg
                    text-xs

                    bg-white/[0.05]
                    text-neutral-400
                  "
                >
                  {batch.tasks.length}
                </span>
              </motion.div>
            ))
          ) : (
            <div
              className="
                h-40
                flex
                items-center
                justify-center

                rounded-2xl

                border border-dashed
                border-white/10

                text-neutral-500
              "
            >
              No lists created yet
            </div>
          )}
        </div>

        {/* Footer */}
        <div
          className="
            mt-6
            flex
            justify-between
            items-center

            text-sm
            text-neutral-500
          "
        >
          <span>Open Board</span>

          <span
            className="
              opacity-0
              group-hover:opacity-100
              transition
            "
          >
            →
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default BoardContainer;