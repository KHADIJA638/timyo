import { FaUser } from "react-icons/fa"; // icon dyal user
import { FaSignInAlt } from "react-icons/fa"; // icon dyal login
export default function Nav() {

  return (
    <div className= "bg-blue-950">
     <div className="flex items-center justify-between p-4 ">
      <h1 className="text-3xl font-bold text-white flex pl-20">TIMYO</h1>


      <div className="flex gap-4 ">
        <button className="px-2 py-2 bg-sky-100 rounded-xl flex items-center justify-between gap-1"> <FaSignInAlt size={18}/> Login</button>
        <button className="px-2 py-2 bg-sky-100 rounded-xl flex items-center justify-between gap-1"><FaUser size={14} /> Register</button>
      </div>
    </div>
  </div>
   );
}


