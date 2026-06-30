import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Eye, EyeOff, Mail, Lock, CheckCircle, XCircle } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();

  const [emailAddress, setEmailAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const isValidEmail = useMemo(() => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress);
  }, [emailAddress]);

  const hasMinLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecialCharacter = /[@$!%*?&]/.test(password);

  const isValidPassword =
    hasMinLength &&
    hasUpperCase &&
    hasLowerCase &&
    hasNumber &&
    hasSpecialCharacter;

  const passwordsMatch =
    password.length > 0 &&
    confirmPassword.length > 0 &&
    password === confirmPassword;

  const isFormValid = isValidEmail && isValidPassword && passwordsMatch;

  const ValidationItem = ({
    isValid,
    text,
  }: {
    isValid: boolean;
    text: string;
  }) => (
    <div className="flex items-center gap-1 text-xs">
      {isValid ? (
        <CheckCircle size={14} className="text-emerald-500" />
      ) : (
        <XCircle size={14} className="text-red-500" />
      )}

      <span>{text}</span>
    </div>
  );

  const handleRegister = async () => {
    try {
      setErrorMessage("");
      setIsLoading(true);

      const response = await axios.post("http://localhost:3000/auth/register", {
        email: emailAddress,
        password,
        confirm_password: confirmPassword,
      });

      if (response.data.status) {
        navigate("/login");
      } else {
        setErrorMessage(response.data.message);
      }
    } catch (error: any) {
      setErrorMessage(error?.response?.data?.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-amber-50 px-4">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 bg-clip-text text-4xl font-bold text-transparent">
            Vanshawali
          </h1>

          <p className="mt-3 text-base font-medium text-slate-700">
            Begin Your Family Journey
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Create your account and start building your Vanshawali
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl">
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
                  placeholder="Create password"
                  className="w-full bg-transparent px-3 py-3 outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
                <ValidationItem isValid={hasMinLength} text="8+ Characters" />

                <ValidationItem isValid={hasUpperCase} text="Uppercase" />

                <ValidationItem isValid={hasLowerCase} text="Lowercase" />

                <ValidationItem isValid={hasNumber} text="Number" />

                <ValidationItem isValid={hasSpecialCharacter} text="Special" />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Confirm Password
              </label>

              <div className="flex items-center rounded-xl border border-slate-300 px-3">
                <Lock size={18} className="text-slate-500" />

                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  placeholder="Confirm password"
                  className="w-full bg-transparent px-3 py-3 outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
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
              onClick={handleRegister}
              className={`w-full rounded-xl py-3 font-semibold text-white ${
                isFormValid
                  ? "bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500"
                  : "cursor-not-allowed bg-slate-400"
              }`}
            >
              {isLoading ? "Registering..." : "Register"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
