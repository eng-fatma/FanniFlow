
function Login() {
  return (
    <main className="min-h-screen flex flex-row-reverse bg-white">

      {/* Brand Section - Right */}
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

      {/* Login Section - Left */}
      <section
        className="w-1/2 flex flex-col items-center justify-center"
        dir="rtl"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          مرحباً بعودتك!
        </h2>

        <p className="text-gray-500">
          سجل الدخول للوصول إلى حسابك
        </p>
      </section>

    </main>
  )
}

export default Login
