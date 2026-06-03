import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Board from "../components/Board";
import { useBoards } from "../context/BoardContext";
import { useParams } from "react-router-dom";



const Planning = () => {
  const { id } = useParams();

  const { boards } = useBoards();

  return (
    <>
      <Navbar />

      <div className="flex">

        <div className="hidden lg:block">
          <Sidebar /> 
        </div>

        <div className="m-2 rounded-lg bg-neutral-900 w-full h-screen">

          <div className="text-2xl font-bold p-4">
            {boards[id - 1]?.title}
          </div>

          <Board ID={Number(id)} />

        </div>

      </div>
    </>
  );
};
export default Planning;