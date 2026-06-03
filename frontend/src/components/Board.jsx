import { useState } from "react";
import { motion } from "framer-motion";
import {
  Trash2,
  Pencil,
  Check,
  X,
  Plus,
} from "lucide-react";

import { useBoards } from "../context/BoardContext";

const Board = ({ ID }) => {
  const { boards, setBoards } = useBoards();

  const currentBoard = boards.find(
    (board) => board.id === ID
  );

  const [newColumn, setNewColumn] = useState("");
  const [taskInputs, setTaskInputs] = useState({});
  const [editingTask, setEditingTask] = useState(null);
  const [editedText, setEditedText] = useState("");

  if (!currentBoard) {
    return (
      <div className="p-10 text-center">
        Board not found
      </div>
    );
  }

  const priorityColors = {
    high: "bg-red-500/20 text-red-400",
    medium: "bg-yellow-500/20 text-yellow-400",
    low: "bg-green-500/20 text-green-400",
  };

  function updateBoard(updatedBoard) {
    setBoards(
      boards.map((board) =>
        board.id === ID ? updatedBoard : board
      )
    );
  }

  function addColumn() {
    if (!newColumn.trim()) return;

    const updatedBoard = {
      ...currentBoard,
      batches: [
        ...currentBoard.batches,
        {
          id: Date.now(),
          board: newColumn,
          tasks: [],
        },
      ],
    };

    updateBoard(updatedBoard);
    setNewColumn("");
  }

  function deleteColumn(columnId) {
    const updatedBoard = {
      ...currentBoard,
      batches: currentBoard.batches.filter(
        (batch) => batch.id !== columnId
      ),
    };

    updateBoard(updatedBoard);
  }

  function addTask(columnId) {
    const taskText = taskInputs[columnId];

    if (!taskText?.trim()) return;

    const updatedBoard = {
      ...currentBoard,
      batches: currentBoard.batches.map((batch) => {
        if (batch.id !== columnId) return batch;

        return {
          ...batch,
          tasks: [
            ...batch.tasks,
            {
              id: Date.now(),
              task: taskText,
              completed: false,
              priority: "medium",
            },
          ],
        };
      }),
    };

    updateBoard(updatedBoard);

    setTaskInputs({
      ...taskInputs,
      [columnId]: "",
    });
  }

  function deleteTask(columnId, taskId) {
    const updatedBoard = {
      ...currentBoard,
      batches: currentBoard.batches.map((batch) => {
        if (batch.id !== columnId) return batch;

        return {
          ...batch,
          tasks: batch.tasks.filter(
            (task) => task.id !== taskId
          ),
        };
      }),
    };

    updateBoard(updatedBoard);
  }

  function toggleTask(columnId, taskId) {
    const updatedBoard = {
      ...currentBoard,
      batches: currentBoard.batches.map((batch) => {
        if (batch.id !== columnId) return batch;

        return {
          ...batch,
          tasks: batch.tasks.map((task) =>
            task.id === taskId
              ? {
                  ...task,
                  completed: !task.completed,
                }
              : task
          ),
        };
      }),
    };

    updateBoard(updatedBoard);
  }

  function startEditing(task) {
    setEditingTask(task.id);
    setEditedText(task.task);
  }

  function saveTask(columnId, taskId) {
    if (!editedText.trim()) return;

    const updatedBoard = {
      ...currentBoard,
      batches: currentBoard.batches.map((batch) => {
        if (batch.id !== columnId) return batch;

        return {
          ...batch,
          tasks: batch.tasks.map((task) =>
            task.id === taskId
              ? {
                  ...task,
                  task: editedText,
                }
              : task
          ),
        };
      }),
    };

    updateBoard(updatedBoard);

    setEditingTask(null);
    setEditedText("");
  }

  return (
    <div className="p-4">
      {/* Columns */}
      <div
        className="
          flex
          gap-6
          overflow-x-auto
          pb-6
        "
      >
        {currentBoard.batches.map((batch) => (
          <motion.div
            key={batch.id}
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="
              min-w-[340px]
              max-w-[340px]

              bg-white/[0.03]
              backdrop-blur-xl

              border border-white/10

              rounded-3xl

              p-5
            "
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-5">
              <div>
                <h2 className="font-bold text-lg">
                  {batch.board}
                </h2>

                <p className="text-sm text-neutral-500">
                  {batch.tasks.length} Tasks
                </p>
              </div>

              <button
                onClick={() =>
                  deleteColumn(batch.id)
                }
                className="
                  p-2
                  rounded-xl
                  bg-red-500/10
                  text-red-400
                "
              >
                <Trash2 size={16} />
              </button>
            </div>

            {/* Tasks */}
            <div className="space-y-3">
              {batch.tasks.map((task) => (
                <motion.div
                  key={task.id}
                  whileHover={{
                    y: -2,
                  }}
                  className="
                    p-4
                    rounded-2xl

                    bg-neutral-900/80

                    border border-white/5
                  "
                >
                  <div className="flex gap-3 items-start">
                    <input
                      type="checkbox"
                      checked={
                        task.completed
                      }
                      onChange={() =>
                        toggleTask(
                          batch.id,
                          task.id
                        )
                      }
                    />

                    <div className="flex-1">
                      {editingTask ===
                      task.id ? (
                        <input
                          autoFocus
                          value={editedText}
                          onChange={(e) =>
                            setEditedText(
                              e.target.value
                            )
                          }
                          className="
                            w-full
                            bg-neutral-800
                            rounded-lg
                            px-3
                            py-2
                          "
                        />
                      ) : (
                        <p
                          className={`
                            ${
                              task.completed
                                ? "line-through text-neutral-500"
                                : ""
                            }
                          `}
                        >
                          {task.task}
                        </p>
                      )}

                      <div className="mt-2">
                        <span
                          className={`
                            px-2
                            py-1
                            rounded-lg
                            text-xs
                            ${
                              priorityColors[
                                task.priority
                              ]
                            }
                          `}
                        >
                          {task.priority}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-1">
                      {editingTask ===
                      task.id ? (
                        <>
                          <button
                            onClick={() =>
                              saveTask(
                                batch.id,
                                task.id
                              )
                            }
                          >
                            <Check
                              size={16}
                            />
                          </button>

                          <button
                            onClick={() =>
                              setEditingTask(
                                null
                              )
                            }
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() =>
                              startEditing(
                                task
                              )
                            }
                          >
                            <Pencil
                              size={16}
                            />
                          </button>

                          <button
                            onClick={() =>
                              deleteTask(
                                batch.id,
                                task.id
                              )
                            }
                          >
                            <Trash2
                              size={16}
                            />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Add Task */}
            <div className="mt-4 space-y-3">
              <input
                placeholder="Add a task..."
                value={
                  taskInputs[batch.id] ||
                  ""
                }
                onChange={(e) =>
                  setTaskInputs({
                    ...taskInputs,
                    [batch.id]:
                      e.target.value,
                  })
                }
                className="
                  w-full
                  px-4
                  py-3
                  rounded-2xl
                  bg-white/[0.03]
                  border border-white/10
                  outline-none
                "
              />

              <button
                onClick={() =>
                  addTask(batch.id)
                }
                className="
                  w-full
                  py-3
                  rounded-2xl

                  bg-gradient-to-r
                  from-blue-500
                  to-indigo-500
                "
              >
                Add Task
              </button>
            </div>
          </motion.div>
        ))}

        {/* Add Column */}
        <div
          className="
            min-w-[320px]
            h-fit

            border-2
            border-dashed
            border-white/10

            rounded-3xl

            p-5
          "
        >
          <input
            value={newColumn}
            onChange={(e) =>
              setNewColumn(
                e.target.value
              )
            }
            placeholder="Column name..."
            className="
              w-full
              px-4
              py-3
              rounded-xl

              bg-white/[0.03]

              border border-white/10
            "
          />

          <button
            onClick={addColumn}
            className="
              mt-4
              w-full
              py-3

              rounded-xl

              bg-blue-500

              flex
              justify-center
              items-center
              gap-2
            "
          >
            <Plus size={16} />
            Add Column
          </button>
        </div>
      </div>
    </div>
  );
};

export default Board;