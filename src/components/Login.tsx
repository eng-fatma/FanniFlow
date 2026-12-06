import maintenanceImage from '../assets/Generated Image.png'

function Login() {
  return (
    <main className="min-h-screen flex flex-row-reverse bg-white">

      {/* Brand Section */}
      
{/* Brand Section */}
<section className="w-1/2 flex flex-col items-center justify-center bg-slate-50 px-10">

  {/* Logo */}
  <div className="flex items-center gap-3 mb-10">
    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
      F
    </div>

    <h1 className="text-3xl font-bold text-blue-700">
      FanniFlow
    </h1>
  </div>

  {/* Title */}
  <h2 className="text-3xl font-bold text-gray-800 text-center leading-relaxed">
    شريكك الذكي
    <br />
    في خدمات الصيانة
  </h2>

  {/* Description */}
  <p className="text-gray-500 text-center mt-5 leading-8 max-w-md">
    منصة متكاملة لإدارة طلبات الصيانة وتنظيم أعمال الفنيين ومتابعة العملاء بسهولة
  </p>

  {/* Illustration Placeholder */}
 <div className="w-full max-w-md mt-10">
  <img
    src={maintenanceImage}
    alt="FannyFlow Maintenance"
    className="w-full h-64 object-contain"
  />
</div>

</section>


      {/* Login Section */}
      <section
        className="w-1/2 flex flex-col items-center justify-center px-12"
        dir="rtl"
      >
        <div className="w-full max-w-md">

          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            مرحباً بعودتك!
          </h2>

          <p className="text-gray-500 mb-8">
            سجل الدخول للوصول إلى حسابك
          </p>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-gray-700 mb-2">
              البريد الإلكتروني
            </label>

            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600"
              dir="ltr"
            />
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="block text-gray-700 mb-2">
              كلمة المرور
            </label>

            <input
              type="password"
              placeholder="أدخل كلمة المرور"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-blue-600"
              dir="ltr"
            />
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between mb-7">
            <label className="flex items-center gap-2 text-gray-600">
              <input type="checkbox" />
              تذكرني
            </label>

            <a href="#" className="text-blue-600 text-sm">
              نسيت كلمة المرور؟
            </a>
          </div>

          {/* Login Button */}
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
            تسجيل الدخول
          </button>

          {/* //// */}

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-sm text-gray-400">
              أو سجل الدخول باستخدام
            </span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Social Login */}
          <div className="flex gap-4">

            <button className="flex-1 border border-gray-300 rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-gray-50 transition">
              <span className="font-bold text-blue-600">G</span>
              Google
            </button>

            <button className="flex-1 border border-gray-300 rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-gray-50 transition">
              <span className="font-bold text-gray-700">M</span>
              Microsoft
            </button>

          </div>

          {/* Create Account */}
          <p className="text-center text-gray-500 mt-8">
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
