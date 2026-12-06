
function Login() {
  return (
    <main className="min-h-screen flex flex-row-reverse bg-white">

      {/* Brand Section */}
      <section className="w-1/2 flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold text-blue-700">
          FanniFlow
        </h1>

        <h2 className="text-3xl font-bold text-gray-800 mt-8 text-center">
          شريكك الذكي
          <br />
          في خدمات الصيانة
        </h2>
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

        </div>
      </section>

    </main>
  )
}

export default Login
