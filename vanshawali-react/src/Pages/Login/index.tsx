import { Link, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import axios from "axios";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");

  const isValidEmail = useMemo(() => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress);
  }, [emailAddress]);

  const isFormValid = isValidEmail && password.length > 0;

  const handleLogin = async () => {
    try {
      setErrorMessage("");
      setIsLoading(true);

      const response = await axios.post("http://localhost:3000/auth/login", {
        email: emailAddress,
        password,
      });

      console.log("LOGIN RESPONSE:", response.data);

      if (response.data.status) {
        login(response.data.access_token);

        navigate("/dashboard");
      } else {
        setErrorMessage(response.data.message);
      }
    } catch (error: any) {
      setErrorMessage(error?.response?.data?.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100 px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="mb-8 text-center">
          <h1 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 bg-clip-text text-4xl font-bold text-transparent">
            Vanshawali
          </h1>

          <p className="mt-3 text-base font-medium text-slate-700">
            Preserving Generations, Connecting Families
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Sign in to continue your family journey
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Email Address
            </label>

            <div className="flex items-center rounded-xl border border-slate-300 px-3">
              <Mail size={18} className="text-slate-500" />

              <input
                type="email"
                value={emailAddress}
                onChange={(event) => setEmailAddress(event.target.value)}
                placeholder="Enter email"
                className="w-full bg-transparent px-3 py-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium">Password</label>

            <div className="flex items-center rounded-xl border border-slate-300 px-3">
              <Lock size={18} className="text-slate-500" />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter password"
                className="w-full bg-transparent px-3 py-3 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
              {errorMessage}
            </div>
          )}

          <button
            disabled={!isFormValid || isLoading}
            onClick={handleLogin}
            className={`w-full rounded-xl py-3 font-semibold text-white ${
              isFormValid
                ? "bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500"
                : "cursor-not-allowed bg-slate-400"
            }`}
          >
            {isLoading ? "Signing In..." : "Sign In"}
          </button>

          <p className="text-center text-slate-600">
            Don't have an account?
            <Link to="/register" className="ml-2 font-semibold text-indigo-600">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
