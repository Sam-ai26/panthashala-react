import { useState, useRef } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "../../assets/images/nav-logo.png";
import { Link } from "react-router-dom";
import "./NavigationBar.css";

export default function NavigationBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [bookDropdownOpen, setBookDropdownOpen] = useState(false);
  const timeoutRef = useRef();

  const navLinks = [
    { name: "Home", href: "/" },
    {
      name: "Destinations",
      submenu: [
        { name: "Shantiniketan", href: "/destinations/shantiniketan" },
        { name: "Dooars", href: "/destinations/dooars" },
      ],
    },
    { name: "About Us", href: "/about" },
    { name: "Facilities", href: "/facilities" },
    {
      name: "Gallery",
      submenu: [
        { name: "Shantiniketan", href: "/gallery/shantiniketan" },
        { name: "Dooars", href: "/gallery/dooars" },
      ],
    },
    { name: "FAQ", href: "/faq" },
    {
      name: "Locate Us",
      submenu: [
        { name: "Shantiniketan", href: "/locate/shantiniketan" },
        { name: "Dooars", href: "/locate/dooars" },
      ],
    },
    { name: "Contact Us", href: "/contact" },
  ];

  const handleMouseEnter = (menu) => {
    clearTimeout(timeoutRef.current);
    setDropdownOpen(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setDropdownOpen(null), 150);
  };

  return (
    <nav className="glass-nav fixed z-50 py-3 w-full bg-white/70 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/">
            <img src={logo} alt="Panthashala Logo" className="h-15 w-auto" />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden xl:flex space-x-6 items-center mx-auto">
            {navLinks.map((link, idx) =>
              !link.submenu ? (
                <li key={idx}>
                  <Link
                    to={link.href}
                    className="text-gray-700 hover:text-[#027e48] font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ) : (
                <li
                  key={idx}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(link.name)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    className="flex items-center space-x-1 text-gray-700 font-medium hover:text-[#027e48] focus:outline-none"
                    aria-haspopup="true"
                    aria-expanded={dropdownOpen === link.name}
                  >
                    <span>{link.name}</span>
                    <ChevronDown
                      size={16}
                      className={`transform transition-transform duration-300 ${
                        dropdownOpen === link.name ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <DropdownMenu
                    isOpen={dropdownOpen === link.name}
                    submenu={link.submenu}
                  />
                </li>
              )
            )}
          </ul>

          {/* Book a Stay */}
          <div
            className="hidden xl:flex relative"
            onMouseEnter={() => {
              clearTimeout(timeoutRef.current);
              setBookDropdownOpen(true);
            }}
            onMouseLeave={() => {
              timeoutRef.current = setTimeout(() => {
                setBookDropdownOpen(false);
              }, 200);
            }}
          >
            <button className="flex items-center px-5 py-2 book-btn text-white rounded-md font-semibold transition">
              Book a Stay
              <ChevronDown
                size={16}
                className={`ml-1 transition-transform duration-300 ${
                  bookDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <ul
              className={`absolute right-0 top-full pt-0 mt-1 w-44 bg-white rounded-md shadow-lg border border-gray-200
                transition-all duration-300 ${
                  bookDropdownOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-2"
                }`}
            >
              <li>
                <Link
                  to="/book/shantiniketan"
                  className="block px-4 py-2 hover:bg-indigo-50"
                >
                  Shantiniketan
                </Link>
              </li>
              <li>
                <Link
                  to="/book/dooars"
                  className="block px-4 py-2 hover:bg-indigo-50"
                >
                  Dooars
                </Link>
              </li>
            </ul>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:text-[#027e48] transition-all duration-300"
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              <Menu
                size={24}
                className={`absolute transition-opacity duration-300 ${
                  mobileMenuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <X
                size={24}
                className={`absolute transition-opacity duration-300 ${
                  mobileMenuOpen ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-gray-200 transition-all duration-300">
          <MobileMenu navLinks={navLinks} closeMenu={() => setMobileMenuOpen(false)} />
        </div>
      )}
    </nav>
  );
}

// Desktop dropdown menu
function DropdownMenu({ isOpen, submenu }) {
  return (
    <ul
      className={`absolute left-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg
        transform origin-top transition-all duration-300
        ${isOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"}`}
      style={{ zIndex: 999 }}
    >
      {submenu.map((item, idx) => (
        <li key={idx}>
          <Link
            to={item.href}
            className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-[#027e48] font-medium rounded-md"
          >
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// Mobile Menu
function MobileMenu({ navLinks, closeMenu }) {
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const toggleDropdown = (menu) => setDropdownOpen(dropdownOpen === menu ? null : menu);

  return (
    <ul className="flex flex-col px-4 py-4 space-y-2">
      {navLinks.map((link, idx) =>
        !link.submenu ? (
          <li key={idx}>
            <Link
              to={link.href}
              className="block px-3 py-2 rounded-md text-gray-700 hover:bg-indigo-50 hover:text-[#027e48] font-medium"
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          </li>
        ) : (
          <li key={idx}>
            <button
              onClick={() => toggleDropdown(link.name)}
              className="flex justify-between items-center w-full px-3 py-2 text-gray-700 font-medium rounded-md hover:bg-indigo-50 hover:text-[#027e48] focus:outline-none"
            >
              {link.name}
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${
                  dropdownOpen === link.name ? "rotate-180" : ""
                }`}
              />
            </button>
            {dropdownOpen === link.name && (
              <ul className="pl-4 mt-1 space-y-1 border-l border-gray-300">
                {link.submenu.map((subitem, idx) => (
                  <li key={idx}>
                    <Link
                      to={subitem.href}
                      className="block px-3 py-2 text-gray-700 rounded-md hover:bg-indigo-50 hover:text-[#027e48] font-medium"
                      onClick={closeMenu}
                    >
                      {subitem.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        )
      )}

      {/* Mobile Book a Stay */}
      <li>
        <button
          onClick={() => toggleDropdown("book")}
          className="flex justify-between items-center w-full px-3 py-2 text-white book-btn font-semibold rounded-md"
        >
          Book a Stay
          <ChevronDown
            size={16}
            className={`transition-transform duration-300 ${
              dropdownOpen === "book" ? "rotate-180" : ""
            }`}
          />
        </button>
        {dropdownOpen === "book" && (
          <ul className="pl-4 mt-1 space-y-1 border-l border-gray-300">
            <li>
              <Link
                to="/book/shantiniketan"
                className="block px-3 py-2 text-gray-700 hover:bg-indigo-50 hover:text-[#027e48] font-medium"
                onClick={closeMenu}
              >
                Shantiniketan
              </Link>
            </li>
            <li>
              <Link
                to="/book/dooars"
                className="block px-3 py-2 text-gray-700 hover:bg-indigo-50 hover:text-[#027e48] font-medium"
                onClick={closeMenu}
              >
                Dooars
              </Link>
            </li>
          </ul>
        )}
      </li>
    </ul>
  );
}