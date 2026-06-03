import { useState } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import BoardContainer from "../components/BoardContainer";

import { useBoards } from "../context/BoardContext";

const HeroSection = () => {
  const { boards, setBoards } = useBoards();

  const [search, setSearch] = useState("");

  function searchBoard(e) {
    setSearch(e.target.value);
  }

  function deleteBoard(id) {
    setBoards(
      boards.filter(
        (board) => board.id !== id
      )
    );
  }

  const filteredBoards = boards.filter((board) =>
    board.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar searchBoard={searchBoard} />

      <div className="flex">
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        <main
          className="
            flex-1
            min-h-[calc(100vh-64px)]
            bg-[#0A0A0A]
            relative
            overflow-auto
          "
        >
          {/* Background Blur Effects */}
          <div className="fixed inset-0 -z-10 overflow-hidden">
            <div
              className="
                absolute
                top-0
                left-0

                w-[500px]
                h-[500px]

                bg-blue-500/10

                blur-[180px]
              "
            />

            <div
              className="
                absolute
                bottom-0
                right-0

                w-[500px]
                h-[500px]

                bg-purple-500/10

                blur-[180px]
              "
            />
          </div>

          {/* Header */}
          <div className="p-8">
            <div className="mb-8">
              <h1
                className="
                  text-4xl
                  font-bold
                  text-white
                "
              >
                Your Boards
              </h1>

              <p
                className="
                  text-neutral-400
                  mt-2
                "
              >
                Organize your projects and tasks
              </p>
            </div>

            {/* Stats */}
            <div
              className="
                flex
                flex-wrap
                gap-4
                mb-10
              "
            >
              <div
                className="
                  bg-white/[0.03]
                  border border-white/10
                  rounded-2xl
                  px-6
                  py-4
                "
              >
                <p className="text-neutral-400 text-sm">
                  Total Boards
                </p>

                <h2 className="text-2xl font-bold">
                  {boards.length}
                </h2>
              </div>

              <div
                className="
                  bg-white/[0.03]
                  border border-white/10
                  rounded-2xl
                  px-6
                  py-4
                "
              >
                <p className="text-neutral-400 text-sm">
                  Total Tasks
                </p>

                <h2 className="text-2xl font-bold">
                  {boards.reduce(
                    (acc, board) =>
                      acc +
                      board.batches.reduce(
                        (sum, batch) =>
                          sum + batch.tasks.length,
                        0
                      ),
                    0
                  )}
                </h2>
              </div>
            </div>

            {/* Boards Grid */}
            {filteredBoards.length > 0 ? (
              <div
                className="
                  grid
                  grid-cols-1
                  sm:grid-cols-2
                  lg:grid-cols-3
                  xl:grid-cols-4
                  gap-6
                "
              >
                {filteredBoards.map((board) => (
                  <BoardContainer
                    key={board.id}
                    id={board.id}
                    title={board.title}
                    batches={board.batches}
                    deleteBoard={deleteBoard}
                  />
                ))}
              </div>
            ) : (
              <div
                className="
                  h-[400px]
                  flex
                  flex-col
                  items-center
                  justify-center

                  border
                  border-dashed
                  border-white/10

                  rounded-3xl
                "
              >
                <h2
                  className="
                    text-2xl
                    font-semibold
                    mb-2
                  "
                >
                  No Boards Found
                </h2>

                <p className="text-neutral-500">
                  Try another search term.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default HeroSection;