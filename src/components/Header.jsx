import bar from "../assets/bar.svg";
import yt from "../assets/yt.svg";
import search from "../assets/search.svg";
import mic from "../assets/mic.svg";
import plus from "../assets/plus.svg";
import bell from "../assets/bell.svg";
import Picture1 from "../assets/Picture1.jpg";

function Header() {
  return (
    <div className="bg-white h-16 flex items-center justify-between px-4">
      <div className="flex items-center gap-4 w-[20%]">
        <img className="h-6 cursor-pointer" src={bar} alt="menu" />
        <img className="h-100% w-100%" src={yt} alt="youtube logo" />
      </div>

      <div className="flex items-center justify-center gap-4 w-[60%]">
        <div className="flex w-full max-w-150">
          <input
            className="border border-gray-300 rounded-l-full py-2 px-4 w-full focus:outline-none focus:border-blue-500"
            type="text"
            placeholder="Search"
          />
          <button className="bg-gray-100 border border-l-0 border-gray-300 rounded-r-full px-5 hover:bg-gray-200">
            <img className="h-5" src={search} alt="search" />
          </button>
        </div>
        <div className="bg-gray-100 p-2 rounded-full hover:bg-gray-200 cursor-pointer">
          <img className="h-5" src={mic} alt="mic" />
        </div>
      </div>

      <div className="flex items-center justify-end gap-5 w-[20%]">
        <div className="flex items-center gap-1 cursor-pointer hover:bg-gray-100 p-2 rounded-full">
          <img className="h-6" src={plus} alt="create" />
          <span className="text-sm font-medium">Create</span>
        </div>
        <img className="h-6 cursor-pointer" src={bell} alt="notifications" />
        <div className="h-8 w-8 bg-purple-600 rounded-full text-white flex items-center justify-center overflow-hidden">
          <img
            src={Picture1}
            alt="Profile"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

export default Header