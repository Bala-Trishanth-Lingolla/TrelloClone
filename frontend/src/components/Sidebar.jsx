import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Plus, LayoutDashboard, ArrowRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useBoards } from "../context/BoardContext";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const { boards, setBoards } = useBoards();

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");

  function handleCreateBoard() {
    if (!title.trim()) return;

    const newBoard = {
      id: Date.now(),
      title: title,
      batches: [
        {
          id: Date.now() + 1,
          board: "To Do",
          tasks: [],
        },
        {
          id: Date.now() + 2,
          board: "In Progress",
          tasks: [],
        },
        {
          id: Date.now() + 3,
          board: "Completed",
          tasks: [],
        },
      ],
    };

    setBoards([...boards, newBoard]);

    setTitle("");
    setShowModal(false);
  }

  return (
    <>
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="
          w-72
          h-[calc(100vh-64px)]
          bg-white/[0.03]
          backdrop-blur-xl
          border-r border-white/10
          p-5
          flex flex-col
          overflow-hidden
        "
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-bold text-white">
              Workspace
            </h2>

            <p className="text-sm text-neutral-400">
              {boards.length} Boards
            </p>
          </div>

          <motion.button
            whileHover={{
              scale: 1.1,
              rotate: 90,
            }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowModal(true)}
            className="
              p-2.5
              rounded-xl
              bg-blue-500
              hover:bg-blue-600
              transition
            "
          >
            <Plus size={18} />
          </motion.button>
        </div>

        {/* Board List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {boards.map((board) => {
            const active =
              location.pathname ===
              `/planning/${board.id}`;

            const totalTasks = board.batches.reduce(
              (acc, batch) =>
                acc + batch.tasks.length,
              0
            );

            return (
              <motion.div
                key={board.id}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() =>
                  navigate(`/planning/${board.id}`)
                }
                className={`
                  group
                  cursor-pointer
                  rounded-2xl
                  p-4
                  transition-all

                  ${
                    active
                      ? "bg-blue-500/20 border border-blue-500/40"
                      : "bg-white/[0.02] hover:bg-white/[0.05] border border-transparent"
                  }
                `}
              >
                <div className="flex items-center justify-between">
                  <div className="flex gap-3 items-center">
                    <div
                      className={`
                        p-2 rounded-lg

                        ${
                          active
                            ? "bg-blue-500"
                            : "bg-neutral-800"
                        }
                      `}
                    >
                      <LayoutDashboard size={16} />
                    </div>

                    <div>
                      <h3 className="font-medium text-white">
                        {board.title}
                      </h3>

                      <p className="text-xs text-neutral-400">
                        {totalTasks} Tasks
                      </p>
                    </div>
                  </div>

                  <ArrowRight
                    size={16}
                    className="
                      opacity-0
                      group-hover:opacity-100
                      transition
                    "
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.aside>

      {/* Create Board Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed
              inset-0
              z-50
              bg-black/70
              backdrop-blur-sm
              flex
              items-center
              justify-center
              p-4
            "
          >
            <motion.div
              initial={{
                scale: 0.9,
                opacity: 0,
              }}
              animate={{
                scale: 1,
                opacity: 1,
              }}
              exit={{
                scale: 0.9,
                opacity: 0,
              }}
              className="
                w-full
                max-w-md

                bg-neutral-950

                border
                border-white/10

                rounded-3xl

                p-6
              "
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">
                  Create Board
                </h2>

                <button
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="
                    p-2
                    rounded-lg
                    hover:bg-white/5
                  "
                >
                  <X size={18} />
                </button>
              </div>

              {/* Input */}
              <input
                type="text"
                placeholder="Board name..."
                value={title}
                onChange={(e) =>
                  setTitle(e.target.value)
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleCreateBoard();
                  }
                }}
                className="
                  w-full
                  px-4
                  py-3

                  rounded-xl

                  bg-white/[0.04]

                  border
                  border-white/10

                  outline-none

                  focus:border-blue-500
                "
              />

              {/* Actions */}
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="
                    px-4
                    py-2

                    rounded-xl

                    bg-white/[0.05]

                    hover:bg-white/[0.08]
                  "
                >
                  Cancel
                </button>

                <button
                  onClick={handleCreateBoard}
                  className="
                    px-5
                    py-2

                    rounded-xl

                    bg-blue-500

                    hover:bg-blue-600

                    transition
                  "
                >
                  Create
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;