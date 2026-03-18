// Header.tsx - Nintendo store header with responsive nav
import { useState } from "react";
import { FaSearch, FaHeart, FaShoppingCart } from "react-icons/fa";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Top header */}
      <div className=" flex h-[70px] border-b border-white lg:border-nintendo-light bg-nintendo-darkred lg:bg-white">
        {/* Logo block */}
        <div className="flex items-center justify-center bg-nintendo-darkred px-4 flex-shrink-0">
          <img
            src="/assets/img/Nintendo-Logo.png"
            alt="Nintendo"
            className="h-[59px]"
          />
        </div>

        {/* Desktop header */}
        <div className="hidden lg:flex flex-1 justify-between items-center px-10">
          {/* Nav */}
          <nav className="flex gap-9">
            <a
              href="#"
              className="flex items-center gap-2 text-white lg:text-[#2d2d2d] font-medium no-underline"
            >
              <img src="/assets/img/compass.png" alt="" className="w-4" />
              <span className="hover:text-red-500 transition-colors">
                Explore
              </span>
            </a>

            <a
              href="#"
              className="flex items-center gap-2 text-white lg:text-[#2d2d2d] font-medium no-underline"
            >
              <img
                src="/assets/img/shopping-bag (1).png"
                alt=""
                className="w-4"
              />
              <span className="hover:text-red-500 transition-colors">Shop</span>
            </a>

            <a
              href="#"
              className="flex items-center gap-2 text-white lg:text-[#2d2d2d] font-medium no-underline"
            >
              <img src="/assets/img/help-octagon.png" alt="" className="w-4" />
              <span className="hover:text-red-500 transition-colors">
                Support
              </span>
            </a>
          </nav>

          {/* Right side */}
          <div className="flex items-center">
            <div className="flex items-center h-8 px-4 mx-4 rounded-[10px] bg-gray-100 lg:bg-nintendo-muted text-xs cursor-pointer group">
              <FaSearch className="text-[16px] text-gray-700 group-hover:text-red-500 transition-colors" />
              <span className="ml-1 group-hover:text-red-500 transition-colors">
                Search
              </span>
            </div>

            <FaHeart className="text-[18px] h-8 w-10 mx-4 px-3 flex items-center justify-center cursor-pointer bg-gray-100 lg:bg-nintendo-muted rounded-[10px] hover:text-red-500 transition-colors" />

            <FaShoppingCart className="text-[18px] h-8 w-10 mx-4 px-3 flex items-center justify-center cursor-pointer bg-gray-100 lg:bg-nintendo-muted rounded-[10px] hover:text-red-500 transition-colors" />

            <button className="flex items-center gap-1.5 px-3.5 py-1.5 border border-[#f13737] rounded-[25px] bg-gray-100 text-xs font-medium text-red-500 ">
              <img src="/assets/img/user.png" alt="" className="w-4" />
              Log in / Sign up
            </button>

            <img
              src="/assets/img/pngimg.com-flags_PNG14592.png"
              alt=""
              className="w-8 h-5 rounded-[5px] mx-4 cursor-pointer bg-gray-100"
            />
          </div>
        </div>

        {/* Mobile hamburger */}
        <div
          className="lg:hidden flex items-center justify-center w-12 h-full cursor-pointer ml-auto"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="flex flex-col justify-around w-8 h-6">
            <span className="block w-full h-[3px] bg-white rounded-sm transition-all"></span>
            <span className="block w-full h-[3px] bg-white rounded-sm transition-all"></span>
            <span className="block w-full h-[3px] bg-white rounded-sm transition-all"></span>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white shadow-lg p-5 border-b">
          <a
            href="#"
            className="flex items-center gap-2.5 py-4 border-b border-nintendo-light text-lg font-medium text-nintendo-textDark"
          >
            <img src="/assets/img/compass.png" alt="" className="w-5" />
            Explore
          </a>
          <a
            href="#"
            className="flex items-center gap-2.5 py-4 border-b border-nintendo-light text-lg font-medium text-nintendo-textDark"
          >
            <img
              src="/assets/img/shopping-bag (1).png"
              alt=""
              className="w-5"
            />
            Shop
          </a>
          <a
            href="#"
            className="flex items-center gap-2.5 py-4 border-b border-nintendo-light text-lg font-medium text-nintendo-textDark"
          >
            <img src="/assets/img/help-octagon.png" alt="" className="w-5" />
            Support
          </a>
          <a
            href="#"
            className="flex items-center gap-2.5 py-4 border-b border-nintendo-light text-lg font-medium text-nintendo-textDark"
          >
            <img src="/assets/img/search-big.png" alt="" className="w-5" />
            Search
          </a>
          <a
            href="#"
            className="flex items-center gap-2.5 py-4 border-b border-nintendo-light text-lg font-medium text-nintendo-textDark"
          >
            <img src="/assets/img/heart.png" alt="" className="w-5" />
            Wishlist
          </a>
          <a
            href="#"
            className="flex items-center gap-2.5 py-4 border-b border-nintendo-light text-lg font-medium text-nintendo-textDark"
          >
            <img src="/assets/img/cart-alt.png" alt="" className="w-5" />
            Cart
          </a>
          <a
            href="#"
            className="flex items-center gap-2.5 py-4 text-lg font-medium text-nintendo-textDark"
          >
            <img src="/assets/img/user.png" alt="" className="w-5" />
            Log in / Sign up
          </a>
        </div>
      )}
    </>
  );
};

export default Header;
