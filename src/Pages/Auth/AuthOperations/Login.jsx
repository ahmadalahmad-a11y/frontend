import { useEffect, useRef, useState } from "react";
import Cookie from "cookie-universal";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faEnvelope,
  faLock,
} from "@fortawesome/free-solid-svg-icons";
import { LOGIN, baseURL } from "../../../Api/Api";
import AuthLayout from "./AuthLayout";

export default function Login() {
  //  States
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // error
  const [err, setErr] = useState("");

  // Loading
  const [loading, setLoading] = useState(false);

  // Ref
  const focus = useRef(null);

  // Cookies
  const cookie = Cookie();

  //   Handle Form Change
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Handle Focus
  useEffect(() => {
    if (focus.current) {
      focus.current.focus();
    }
  }, []);

  //   Handle Submit
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    // setErr("");
    try {
      const res = await axios.post(`${baseURL}/${LOGIN}`, form);
      setLoading(false);
      const token = res.data.token;
      cookie.set("e-commerce", token);
      window.location.pathname = "/dashboard/users";
    } catch (err) {
      console.log(err);
      setLoading(false);
      if (err.response?.status === 401) {
        setErr("Wrong Email Or Password");
      } else {
        setErr("Internal Server Error");
      }
    }
  }

  return (
    <AuthLayout
      dividerText="أو المتابعة عبر"
      error={err}
      eyebrow="بوابة الأعضاء"
      googleLabel="تسجيل الدخول عبر Google"
      loading={loading}
      showcaseBadge="متجر النخبة الإلكتروني"
      showcaseSubtitle="سجّل دخولك لمتابعة طلباتك، الاستفادة من العروض الحصرية، والاستمتاع بتجربة تسوق استثنائية."
      showcaseTitle="مرحباً بك في عالم الفخامة والتسوّق الذكي."
      subtitle="أدخل بريدك الإلكتروني وكلمة المرور للوصول إلى حسابك."
      switchLinkText="أنشئ حساباً الآن"
      switchPrompt="ليس لديك حساب؟"
      switchTo="/register"
      title="تسجيل الدخول"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="auth-field-group">
          <label className="auth-label" htmlFor="login-email">
            البريد الإلكتروني
          </label>
          <div className="auth-input-wrap group">
            <div className="auth-input-icon">
              <FontAwesomeIcon aria-hidden="true" icon={faEnvelope} />
            </div>
            <input
              className="auth-input"
              dir="ltr"
              id="login-email"
              name="email"
              onChange={handleChange}
              placeholder="name@example.com"
              ref={focus}
              required
              type="email"
              value={form.email}
            />
          </div>
        </div>

        <div className="auth-field-group">
          <label className="auth-label" htmlFor="login-password">
            كلمة المرور
          </label>
          <div className="auth-input-wrap group">
            <div className="auth-input-icon">
              <FontAwesomeIcon aria-hidden="true" icon={faLock} />
            </div>
            <input
              className="auth-input-password"
              dir="ltr"
              id="login-password"
              minLength="6"
              name="password"
              onChange={handleChange}
              placeholder="••••••••"
              required
              type="password"
              value={form.password}
            />
          </div>
        </div>

        <button className="auth-btn-primary" disabled={loading} type="submit">
          <span>تسجيل الدخول</span>
          <FontAwesomeIcon aria-hidden="true" icon={faArrowLeft} />
        </button>
      </form>
    </AuthLayout>
  );
}
