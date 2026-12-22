import { useEffect, useRef, useState } from "react";
import Cookie from "cookie-universal";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faEnvelope,
  faGem,
  faLock,
  faRotateLeft,
  faUser,
  faZap,
} from "@fortawesome/free-solid-svg-icons";
import { REGISTER, baseURL } from "../../../Api/Api";
import AuthLayout from "./AuthLayout";

const REGISTER_FEATURES = [
  { icon: faZap, text: "إنشاء حساب فوري خلال أقل من دقيقة" },
  { icon: faGem, text: "خصومات حصرية ومكافآت خاصة للأعضاء" },
  { icon: faRotateLeft, text: "استرجاع مرن وضمان شامل على المشتريات" },
];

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
      role === "1995"
        ? (window.location.pathname = "/dashboard/users")
        : (window.location.pathname = "/");
    } catch (err) {
      console.log(err);
      setLoading(false);
      if (err.response?.status === 422) {
        setErr("Email is already been taken");
      } else {
        setErr("Internal Server Error");
      }
    }
  }

  return (
    <AuthLayout
      dividerText="أو التسجيل عبر"
      error={err}
      eyebrow="عضوية جديدة"
      features={REGISTER_FEATURES}
      googleLabel="التسجيل عبر Google"
      loading={loading}
      showcaseBadge="انضم إلى نخبة المتسوقين"
      showcaseSubtitle="افتح حسابك الآن للاستفادة من العروض الحصرية، تتبع شحناتك لحظياً، والوصول المبكر لأحدث المنتجات."
      showcaseTitle="ابدأ رحلة تسوّق راقية ومميزة اليوم."
      subtitle="أنشئ حسابك الشخصي في خطوات بسيطة واستمتع بمزايا المتجر."
      switchLinkText="سجّل دخولك هنا"
      switchPrompt="لديك حساب بالفعل؟"
      switchTo="/login"
      title="إنشاء حساب جديد"
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="auth-field-group">
          <label className="auth-label" htmlFor="register-name">
            الاسم الكامل
          </label>
          <div className="auth-input-wrap group">
            <div className="auth-input-icon">
              <FontAwesomeIcon aria-hidden="true" icon={faUser} />
            </div>
            <input
              className="auth-input"
              id="register-name"
              name="name"
              onChange={handleChange}
              placeholder="أدخل اسمك الكامل"
              ref={focus}
              required
              type="text"
              value={form.name}
            />
          </div>
        </div>

        <div className="auth-field-group">
          <label className="auth-label" htmlFor="register-email">
            البريد الإلكتروني
          </label>
          <div className="auth-input-wrap group">
            <div className="auth-input-icon">
              <FontAwesomeIcon aria-hidden="true" icon={faEnvelope} />
            </div>
            <input
              className="auth-input"
              dir="ltr"
              id="register-email"
              name="email"
              onChange={handleChange}
              placeholder="name@example.com"
              required
              type="email"
              value={form.email}
            />
          </div>
        </div>

        <div className="auth-field-group">
          <label className="auth-label" htmlFor="register-password">
            كلمة المرور
          </label>
          <div className="auth-input-wrap group">
            <div className="auth-input-icon">
              <FontAwesomeIcon aria-hidden="true" icon={faLock} />
            </div>
            <input
              className="auth-input-password"
              dir="ltr"
              id="register-password"
              minLength="6"
              name="password"
              onChange={handleChange}
              placeholder="6 أحرف على الأقل"
              required
              type="password"
              value={form.password}
            />
          </div>
        </div>

        <button className="auth-btn-primary" disabled={loading} type="submit">
          <span>إنشاء الحساب</span>
          <FontAwesomeIcon aria-hidden="true" icon={faArrowLeft} />
        </button>
      </form>
    </AuthLayout>
  );
}
