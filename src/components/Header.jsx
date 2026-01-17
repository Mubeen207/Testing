import { useState } from "react";
import { Link } from "react-router-dom";
const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="bg-gray-900 text-white shadow-md">
        <div className="mx-auto max-w-7xl px-6 py-4">
          {" "}
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">React Practice</h1>
            <ul className="hidden gap-6 text-sm font-medium md:flex">
              <Link to="/">
                <li className="cursor-pointer transition hover:text-blue-400">
                  Level 1
                </li>
              </Link>
              <Link to="/level2">
                <li className="cursor-pointer transition hover:text-blue-400">
                  Level 2
                </li>
              </Link>
              <Link to="/level3">
                <li className="cursor-pointer transition hover:text-blue-400">
                  Level 3
                </li>
              </Link>
              <Link to="/level4">
                <li className="cursor-pointer transition hover:text-blue-400">
                  Level 4
                </li>
              </Link>
              <Link to="/level5">
                <li className="cursor-pointer transition hover:text-blue-400">
                  Level 5
                </li>
              </Link>
              <Link to="/level6">
                <li className="cursor-pointer transition hover:text-blue-400">
                  Level 6
                </li>
              </Link>
              <Link to="/level7">
                <li className="cursor-pointer transition hover:text-blue-400">
                  Level 7
                </li>
              </Link>
            </ul>

            <button
              onClick={() => setOpen(!open)}
              className="text-2xl md:hidden"
            >
              ☰
            </button>
          </div>
          {open && (
            <ul className="mt-4 flex flex-col gap-3 rounded-lg bg-gray-800 p-4 text-sm md:hidden">
              <li className="cursor-pointer rounded px-3 py-2 transition hover:bg-gray-700">
                Level 1
              </li>
              <li className="cursor-pointer rounded px-3 py-2 transition hover:bg-gray-700">
                Level 2
              </li>
              <li className="cursor-pointer rounded px-3 py-2 transition hover:bg-gray-700">
                Level 3
              </li>
              <li className="cursor-pointer rounded px-3 py-2 transition hover:bg-gray-700">
                Level 4
              </li>
              <li className="cursor-pointer rounded px-3 py-2 transition hover:bg-gray-700">
                Level 5
              </li>
              <li className="cursor-pointer rounded px-3 py-2 transition hover:bg-gray-700">
                Level 6
              </li>
              <li className="cursor-pointer rounded px-3 py-2 transition hover:bg-gray-700">
                Level 7
              </li>
            </ul>
          )}
        </div>
      </header>
    </>
  );
};
export default Header;
