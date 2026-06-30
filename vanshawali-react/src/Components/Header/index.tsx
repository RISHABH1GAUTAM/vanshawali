import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

const Header = () => {
  const navigate = useNavigate();

  const { isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();

    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="text-3xl font-extrabold">
          <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 bg-clip-text text-transparent">
            Vanshawali
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="rounded-xl px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 px-5 py-2.5 font-semibold text-white shadow-lg transition hover:scale-105"
              >
                Register
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/dashboard"
                className="rounded-xl px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="cursor-pointer rounded-xl bg-red-600 px-5 py-2.5 font-semibold text-white shadow-lg transition hover:bg-red-700"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
