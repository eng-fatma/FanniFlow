import { useState } from 'react'
import maintenanceImage from '../assets/Generated Image.png'
import { FcGoogle } from 'react-icons/fc'
import { FaGear } from 'react-icons/fa6'
import {
  FiUser,
  FiLock,
  FiEye,
  FiEyeOff,
  FiChevronDown,
  FiShield,
  FiHeadphones,
} from 'react-icons/fi'

function Login() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <main className="relative min-h-screen flex flex-col-reverse lg:flex-row-reverse bg-gradient-to-br from-sky-50 via-white to-blue-100">

      {/* Logo (top left) */}
      <div className="absolute top-6 left-8 z-10 flex items-center gap-2">
        <h1 className="text-xl font-bold">
          <span className="text-slate-800">Fanni</span>
          <span className="text-blue-600">Flow</span>
        </h1>
        <FaGear className="text-blue-600 text-2xl" />
      </div>

      {/* Secure Data (bottom left) */}
      <div className="hidden lg:flex absolute bottom-5 left-8 items-center gap-2 text-xs text-gray-400">
        <FiShield />
        بياناتك آمنة معنا
      </div>

      {/* Support (bottom right) */}
      <div className="hidden lg:flex absolute bottom-5 right-8 items-center gap-2 text-xs text-gray-400">
        <FiHeadphones />
        دعم فني على مدار الساعة
      </div>

      {/* Brand Section */}
      <section className="w-full lg:w-[58%] flex flex-col items-center justify-center px-6 py-8 lg:px-10">

        {/* Title */}
        <h2 className="text-3xl lg:text-5xl font-extrabold text-center leading-snug">
          <span className="block text-slate-800">
            شريكك الذكي
          </span>

          <span className="block text-blue-600">
            في خدمات الصيانة
          </span>
        </h2>

        {/* Illustration */}
        <div className="w-full max-w-3xl mt-4">
          <img
            src={maintenanceImage}
            alt="FanniFlow Maintenance"
            className="w-full h-64 lg:h-[55vh] object-contain mix-blend-multiply"
          />
        </div>

      </section>


      {/* Login Section */}
      <section className="w-full lg:w-[42%] flex flex-col items-center justify-center px-6 pt-20 pb-8 lg:py-8 lg:px-12" dir="rtl">

        {/* Language Button (above the card) */}
        <div className="w-full max-w-md flex justify-start mb-3">
          <button className="flex items-center gap-2 bg-white/80 border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-700 shadow-sm">
            <span className="w-5 h-3.5 rounded-sm bg-green-700 inline-block"></span>
            العربية
            <FiChevronDown className="text-gray-500" />
          </button>
        </div>

        <div className="w-full max-w-md bg-white/70 backdrop-blur border border-white shadow-lg shadow-blue-100 rounded-3xl p-6 lg:p-8">

          <h2 className="text-2xl lg:text-3xl font-extrabold text-gray-800 mb-2">مرحباً بعودتك!</h2>
          <p className="text-gray-500 mb-6 text-sm">سجل دخولك للوصول إلى لوحة التحكم</p>

          {/* Email */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              البريد الإلكتروني أو اسم المستخدم
            </label>

            <div className="relative">
              <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="أدخل بريدك الإلكتروني"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                dir="ltr"
              />
            </div>
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              كلمة المرور
            </label>

            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="أدخل كلمة المرور"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-10 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                dir="ltr"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          {/* Forgot Password + Remember Me */}
          <div className="flex items-center justify-between mb-5 text-sm">
            <a href="#" className="text-blue-600">
              نسيت كلمة المرور؟
            </a>

            <label className="flex items-center gap-2 text-gray-600" dir="ltr">
              <input type="checkbox" />
              تذكرني
            </label>
          </div>

          {/* Login Button */}
          <button className="w-full bg-gradient-to-r from-blue-500 to-blue-400 text-white py-3 rounded-lg font-bold shadow-md shadow-blue-200 hover:from-blue-600 hover:to-blue-500 transition duration-200">
            تسجيل الدخول
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-4">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-xs text-gray-400">
              أو المتابعة عبر
            </span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Social Login */}
          <div className="flex gap-3" dir="ltr">

            <button className="flex-1 bg-white border border-slate-200 rounded-lg py-2.5 text-sm flex items-center justify-center gap-2 hover:bg-gray-50 transition">
              <FcGoogle size={20} />
              Google
            </button>

            <button className="flex-1 bg-white border border-slate-200 rounded-lg py-2.5 text-sm flex items-center justify-center gap-2 hover:bg-gray-50 transition">
              <div className="grid grid-cols-2 gap-0.5 w-4 h-4">
                <span className="bg-[#F25022]"></span>
                <span className="bg-[#7FBA00]"></span>
                <span className="bg-[#00A4EF]"></span>
                <span className="bg-[#FFB900]"></span>
              </div>
              Microsoft
            </button>

          </div>

          {/* Create Account */}
          <p className="text-center text-gray-500 text-sm mt-5">
            ليس لديك حساب؟
            <a href="#" className="text-blue-600 font-semibold mr-1">
              إنشاء حساب جديد
            </a>
          </p>

        </div>
      </section>

    </main>
  )
}

export default Login