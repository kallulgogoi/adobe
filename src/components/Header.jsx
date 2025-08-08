import { HiOutlineQuestionMarkCircle } from "react-icons/hi";
import { IoNotificationsOutline } from "react-icons/io5";

const Header = () => {
  return (
    <header className="w-full bg-[#323232] text-white px-6 py-3 flex items-center justify-between shadow-md">
      {/* Logo */}
      <div className="flex items-center">
        <img src="images/logo.png" alt="adobe logo" className="h-8 w-auto" />
      </div>

      {/*Icons */}
      <div className="flex items-center gap-6 text-xl">
        <HiOutlineQuestionMarkCircle className="cursor-pointer hover:text-gray-300 transition" />
        <IoNotificationsOutline className="cursor-pointer hover:text-gray-300 transition" />
        <img
          src="images/profileIcon.png"
          alt="profile"
          className="h-8 w-8 rounded-full cursor-pointer"
        />
      </div>
    </header>
  );
};

export default Header;
