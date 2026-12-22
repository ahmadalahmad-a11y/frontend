import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faLock,
  faUserShield,
  faArrowLeft,
  faUserPlus,
  faEye,
  faEyeSlash,
  faCircleExclamation,
  faChevronDown,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";
import { Axios } from "../../../Api/axios";
import { USER } from "../../../Api/Api";
import Loading from "../../../Components/Loading";

export default function AddUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // nav
  const nav = useNavigate();

  // Ref
  const focus = useRef(null);

  // Handle Focus
  useEffect(() => {
    if (focus.current) {
      focus.current.focus();
    }
  }, []);

  const isPasswordValid = password.length >= 6;
  const isFormValid =
    name.trim().length > 1 &&
    email.trim().length > 3 &&
    isPasswordValid &&
    role !== "";

    console.log(name.trim())

  // Handle Submit
  async function HandleSubmit(e) {
    e.preventDefault();
    if (!isFormValid) return;

    setLoading(true);
    setErrorMessage("");

    try {
      await Axios.post(`${USER}/add`, {
        name: name.trim(),
        email: email.trim(),
        password: password,
        role: role,
      });
      nav("/dashboard/users", { replace: true });
    } catch{
      setLoading(false);
      const serverMsg ="Failed to create user. Please check your data and try again." ;
      setErrorMessage(serverMsg);
    }
  }

  return (
    <>
      {loading && <Loading />}

      <div className="dash-page-container">
        {/* Top Header & Navigation */}
        <div className="dash-page-header">
          <div>
            <h1 className="dash-page-title">Add New User</h1>
            <p className="dash-page-subtitle">
              Create a new user account and assign their dashboard permissions
            </p>
          </div>

          <Link  to="/dashboard/users" className="dash-back-btn">
            <FontAwesomeIcon icon={faArrowLeft} className="text-xs" />
            <span>Back to Users</span>
          </Link>
        </div>

        {/* Main Form Card */}
        <div className="dash-card">
          {errorMessage && (
            <div className="dash-form-error" role="alert">
              <FontAwesomeIcon
                icon={faCircleExclamation}
                className="mt-0.5 shrink-0 text-base text-rose-500"
              />
              <div className="flex-1 text-sm leading-snug">{errorMessage}</div>
              <button
                type="button"
                onClick={() => setErrorMessage("")}
                className="text-xs font-semibold uppercase tracking-wider text-rose-600 transition hover:text-rose-800"
              >
                Dismiss
              </button>
            </div>
          )}

          <form onSubmit={HandleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 sm:gap-6">
              {/* Full Name */}
              <div className="dash-form-group">
                <label htmlFor="user-name" className="dash-form-label">
                  User Name <span className="text-sky-500">*</span>
                </label>
                <div className="dash-form-input-wrap">
                  <FontAwesomeIcon
                    icon={faUser}
                    className="dash-form-input-icon"
                  />
                  <input
                    id="user-name"
                    ref={focus}
                    value={name}
                    required
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    placeholder="e.g. Ahmad Al-Sayed"
                    className="dash-form-input"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="dash-form-group">
                <label htmlFor="user-email" className="dash-form-label">
                  Email Address <span className="text-sky-500">*</span>
                </label>
                <div className="dash-form-input-wrap">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="dash-form-input-icon"
                  />
                  <input
                    id="user-email"
                    value={email}
                    required
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="name@example.com"
                    className="dash-form-input"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="dash-form-group">
                <label htmlFor="user-password" className="dash-form-label">
                  Password <span className="text-sky-500">*</span>
                </label>
                <div className="dash-form-input-wrap">
                  <FontAwesomeIcon
                    icon={faLock}
                    className="dash-form-input-icon"
                  />
                  <input
                    id="user-password"
                    value={password}
                    required
                    onChange={(e) => setPassword(e.target.value)}
                    type={showPassword ? "text" : "password"}
                    placeholder="At least 6 characters"
                    className="dash-form-input-with-action"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="dash-form-toggle-btn"
                    title={showPassword ? "Hide password" : "Show password"}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <FontAwesomeIcon
                      icon={showPassword ? faEyeSlash : faEye}
                      className="text-xs"
                    />
                  </button>
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-xs">
                  <span
                    className={`inline-flex items-center gap-1 transition-colors ${
                      isPasswordValid
                        ? "font-medium text-emerald-600"
                        : "text-slate-400"
                    }`}
                  >
                    {isPasswordValid && (
                      <FontAwesomeIcon icon={faCheck} className="text-[10px]" />
                    )}
                    Minimum 6 characters
                  </span>
                </div>
              </div>

              {/* Role Select */}
              <div className="dash-form-group">
                <label htmlFor="user-role" className="dash-form-label">
                  Role Permission <span className="text-sky-500">*</span>
                </label>
                <div className="dash-form-input-wrap">
                  <FontAwesomeIcon
                    icon={faUserShield}
                    className="dash-form-input-icon"
                  />
                  <select
                    id="user-role"
                    value={role}
                    required
                    onChange={(e) => setRole(e.target.value)}
                    className="dash-form-select"
                  >
                    <option disabled value="">
                      Choose a role...
                    </option>
                    <option value="1995">Admin (Full Access)</option>
                    <option value="1999">Product Manager (Catalog & Store)</option>
                    <option value="2001">User (Standard Customer)</option>
                  </select>
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className="dash-form-select-arrow"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col-reverse items-stretch justify-end gap-3 pt-4 border-t border-slate-100 sm:flex-row sm:items-center">
              <Link to="/dashboard/users" className="dash-btn-secondary">
                Cancel
              </Link>

              <button
                type="submit"
                disabled={!isFormValid || loading}
                className="dash-btn-primary"
              >
                <FontAwesomeIcon icon={faUserPlus} className="text-sm" />
                <span>Create User</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
