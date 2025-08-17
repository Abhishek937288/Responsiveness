import React from "react";

const CONST_LINK = [
  { name: "home", to: "/home" },
  { name: "about", to: "/about" },
  { name: "contact", to: "/contact" },
  { name: "signup", to: "/signup" },
];

const Navbar = () => {
  return (
    <>
      <header className="w-full border-b bg-amber-200 border-slate-200 sticky top-0 z-50">
        <nav className="container flex px-5 h-16 justify-between items-center">
          <div>Logo</div>
          <div className="max-sm:hidden flex gap-5">
            {CONST_LINK.map((link, idx) => (
              <a href={link.to} key={idx}>
                {link.name}
              </a>
            ))}
          </div>
          <div className="block sm:hidden">
            <i className="fa-solid fa-bars"></i>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
