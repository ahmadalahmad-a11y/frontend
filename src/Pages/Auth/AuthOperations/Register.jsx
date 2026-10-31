import { useEffect, useRef, useState } from "react";
import Cookie from "cookie-universal";
import google from "../../../assets/Icons/google-icon.avif";
import axios from "axios";
import { REGISTER, baseURL } from "../../../Api/Api";
import Loading from "../../../Components/Loading";
import { Link } from "react-router-dom";

export default function Register() {
  //  States
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });


  // Err
  const [err, setErr] = useState("");
  // loading
  const [loading, setLoading] = useState(false);
  

  // Ref
  const focus = useRef(null);

  // Cookies
  const cookie = Cookie();

  // Handle Focus
  useEffect(() => {
    if (focus.current) {
      focus.current.focus();
    }
  }, []);

  //   Handle Form Change
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  //   Handle Submit
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setErr("");
    try {
      const res = await axios.post(`${baseURL}/${REGISTER}`, form);
      const token = res.data.token;
      setLoading(false);
      cookie.set("e-commerce", token);
      const role = res.data.user.role;
      const go = role === "1995" ? "users" : "writer";
      window.location.pathname = `/dashboard/${go}`;
    } catch (err) {
      console.log(err);
      setLoading(false);
      if (err.response.status === 422) {
        setErr("Email is already been taken");
      } else {
        setErr("Internal Server ERR");
      }
    }
  }

  return (
    <>
      {loading && <Loading />}
      <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/40 to-slate-100 p-4 sm:p-6 md:p-8 relative overflow-hidden">
        {/* Ambient Decorative Blurs */}
        <div className="absolute top-0 right-1/4 -mt-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 -mb-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Auth Card */}
        <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl shadow-blue-900/10 border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10">
          {/* Left Form Section */}
          <div className="lg:col-span-7 p-6 sm:p-10 md:p-12 flex flex-col justify-center">
            {/* Header */}
            <div className="mb-7">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 mb-4 shadow-xs border border-blue-100/80">
                <svg
                  className="w-6 h-6 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                  />
                </svg>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Create an Account
              </h1>
              <p className="text-sm text-slate-500 mt-1.5">
                Join our community and start exploring today.
              </p>
            </div>

            {/* Error Notification */}
            {err !== "" && (
              <div className="auth-error-alert">
                <svg
                  className="w-5 h-5 shrink-0 text-red-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>{err}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label htmlFor="name" className="auth-label">
                  Full Name
                </label>
                <div className="relative">
                  <div className="auth-input-icon">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <input
                    ref={focus}
                    id="name"
                    type="text"
                    name="name"
                    onChange={handleChange}
                    value={form.name}
                  placeholder="Enter Your Name.."
                    required
                    className="auth-input"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="auth-label">
                  Email Address
                </label>
                <div className="relative">
                  <div className="auth-input-icon">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                      />
                    </svg>
                  </div>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    onChange={handleChange}
                    value={form.email}
                    placeholder="name@example.com"
                    required
                    className="auth-input"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label htmlFor="password" className="auth-label">
                  Password
                </label>
                <div className="relative">
                  <div className="auth-input-icon">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>
                  <input
                    id="password"
                  type="password"
                    name="password"
                    onChange={handleChange}
                    value={form.password}
                  placeholder="Enter Your Password.."
                    required
                    minLength="6"
                    className="auth-input-password"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="auth-btn-primary mt-2"
              >
                <span>Create Account</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>

              {/* Divider */}
              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-3 text-slate-400 font-medium tracking-wider">
                    Or register with
                  </span>
                </div>
              </div>

              {/* Google Button */}
              <a
                href="http://127.0.0.1:8000/login-google"
                className="auth-btn-google"
              >
                <img
                  src={google}
                  alt="Register with Google"
                  className="w-5 h-5 object-contain"
                />
                <span>Register with Google</span>
              </a>
            </form>

            {/* Switch to Login */}
            <p className="mt-7 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-blue-600 hover:text-blue-700 transition-colors"
              >
                Sign in here
              </Link>
            </p>
          </div>

          {/* Right Showcase Banner */}
          <div className="relative hidden lg:flex lg:col-span-5 flex-col justify-between p-10 overflow-hidden bg-blue-700">
            
            <div className="absolute inset-0 bg-gradient-to-t from-blue-950/95 via-blue-900/80 to-blue-700/80" />

            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-medium text-white mb-6">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  E-Commerce Store
                </div>
                <h2 className="text-3xl font-extrabold text-white leading-tight tracking-tight">
                  Join our shopping family today.
                </h2>
                <p className="mt-3 text-sm text-blue-100/90 leading-relaxed">
                  Unlock member-only discounts, track your shipments in real-time, and get access to exclusive product drops.
                </p>
              </div>

              <div className="space-y-3 pt-6 border-t border-white/15">
                <div className="showcase-feature-item">
                  <div className="showcase-feature-icon">
                    ✓
                  </div>
                  <span>Instant sign-up in under a minute</span>
                </div>
                <div className="showcase-feature-item">
                  <div className="showcase-feature-icon">
                    ✓
                  </div>
                  <span>Exclusive member perks & rewards</span>
                </div>
                <div className="showcase-feature-item">
                  <div className="showcase-feature-icon">
                    ✓
                  </div>
                  <span>Easy returns & full warranty protection</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
