import { useState } from 'react';
import { CiMenuBurger, CiCircleRemove } from 'react-icons/ci';
import logo from "../img/pizzashop.svg";
import Icon from "../img/iconsavat.svg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="container mx-auto flex items-center justify-between py-[20px] md:py-[35px] text-white px-4 md:px-0">

      <div>
        <img src={logo} alt="logo" className="w-[120px] md:w-[180px]" />
      </div>

      <nav className={`${isOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row absolute md:static top-[80px] left-0 w-full md:w-auto bg-[#140400] md:bg-transparent items-center gap-y-6 md:gap-x-[80px] py-8 md:py-0 z-50`}>
        <a href="#" className="text-[18px] md:text-[20px] font-medium text-white hover:text-[#FF7A2F] duration-300">
          Home
        </a>
        <a href="#menu" className="text-[18px] md:text-[20px] font-medium text-white hover:text-[#FF7A2F] duration-300">
          Menu
        </a>
        <a href="#events" className="text-[18px] md:text-[20px] font-medium text-white hover:text-[#FF7A2F] duration-300">
          Events
        </a>
        <a href="#about" className="text-[18px] md:text-[20px] font-medium text-white hover:text-[#FF7A2F] duration-300">
          About us
        </a>
      </nav>

      <div className="flex items-center gap-x-[10px] md:gap-x-[14px]">
        <button className="hidden sm:block w-[100px] md:w-[140px] h-[44px] md:h-[52px] rounded-full border border-[#FF7A2F] text-[16px] md:text-[18px] font-medium text-white hover:bg-[#FF7A2F] duration-300">
          Log in
        </button>

        <div className="w-[48px] md:w-[58px] h-[48px] md:h-[58px] rounded-full bg-gradient-to-r from-[#FE9C1C] to-[#FF5E2A] flex items-center justify-center cursor-pointer shadow-[0px_4px_24px_rgba(255,94,42,0.4)]">
          <img src={Icon} alt="cart" className="w-[20px] md:w-[24px]" />
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white text-2xl p-2">
          {isOpen ? <CiCircleRemove /> : <CiMenuBurger />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;  