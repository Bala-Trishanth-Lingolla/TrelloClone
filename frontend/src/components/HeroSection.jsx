export default function HeroSection() {
  return (

    <div className="min-h-screen bg-[#0A0A0A] text-white">
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 blur-[150px]" />
      </div>
      <section className="w-full min-h-screen bg-white">
        {/* Navbar */}
        <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center">
              <span className="text-white text-xl">✦</span>
            </div>
            <h1 className="text-3xl font-bold">CRAFT</h1>
          </div>

          <div className="hidden md:flex items-center gap-10 text-gray-600">
            <a href="#">Portfolio</a>
            <a href="#">Services</a>
            <a href="#">About</a>
            <a href="#">Projects</a>
            <a href="#">Testimonials</a>
          </div>

          <button className="border rounded-full px-6 py-3 font-medium hover:bg-black hover:text-white transition">
            Let's Talk
          </button>
        </nav>

        {/* Hero */}
        <div className="max-w-7xl mx-auto px-6 pt-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left Content */}
            <div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm">
                  Available for next months | 2 slots free
                </span>
              </div>

              <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-gray-400">Crafting</span>{" "}
                <span className="inline-block bg-blue-100 px-3 rounded-xl">
                  🎨
                </span>{" "}
                <span className="inline-block bg-pink-100 px-3 rounded-xl">
                  🎯
                </span>{" "}
                Designs
                <br />
                That Work Harder,
                <br />
                Think{" "}
                <span className="inline-block bg-red-100 px-3 rounded-xl">
                  🚀
                </span>{" "}
                <span className="text-gray-400">Bigger.</span>
              </h1>

              <p className="mt-8 text-xl text-gray-500 max-w-xl leading-relaxed">
                From brand identity to web design, I create tailored
                solutions that engage audiences, elevate your brand,
                and drive growth. Whether it's a logo, website, or
                rebrand, let's work together to bring your vision to life.
              </p>

              <button className="mt-10 bg-black text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center gap-3 hover:scale-105 transition">
                Hire Me
                <span>↗</span>
              </button>
            </div>

            {/* Right Side Image */}
            <div className="relative flex justify-center">
              <div className="relative">

                <img
                  src="https://images.unsplash.com/photo-1551650975-87deedd944c3"
                  alt=""
                  className="w-[500px] rounded-3xl shadow-2xl"
                />

                <div className="absolute -top-8 -right-8 w-[450px] h-[280px] bg-white rounded-3xl shadow-xl -z-10 rotate-6"></div>

                <div className="absolute top-10 -left-8 w-[450px] h-[280px] bg-white rounded-3xl shadow-xl -z-10 -rotate-6"></div>

              </div>
            </div>
          </div>

          {/* Brands */}
          <div className="mt-24 border-t pt-10">
            <div className="flex flex-wrap items-center justify-center gap-12 text-gray-400 text-3xl font-semibold">

              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
                  <div className="w-12 h-12 bg-gray-400 rounded-full"></div>
                  <div className="w-12 h-12 bg-gray-500 rounded-full"></div>
                </div>

                <div>
                  <div className="text-orange-500 text-xl">
                    ★★★★★
                  </div>
                  <p className="text-sm text-black">
                    Trusted by 1000+ designers
                  </p>
                </div>
              </div>

              <span>bestofjs</span>
              <span>Product Hunt</span>
              <span>reddit</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}