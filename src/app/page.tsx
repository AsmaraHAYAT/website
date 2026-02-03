export default function HomePage() {
  return (
    <section className="h-screen bg-[#0f172a] text-white flex items-center justify-center">
      <div className="text-center max-w-3xl px-6 mt-24">
        
        <h1 className="text-5xl md:text-6xl font-semibold leading-tight mb-6">
          Modern Ecommerce Website
        </h1>

        <p className="text-gray-300 text-lg mb-10">
          A clean, modern and responsive ecommerce experience
          built with Next.js 15 & Tailwind CSS.
        </p>

        <div className="flex justify-center gap-5">
          <button className="bg-blue-600 hover:bg-blue-700 transition px-8 py-3 rounded-md font-medium">
            Shop Now
          </button>

          <button className="border border-gray-400 hover:bg-white hover:text-black transition px-8 py-3 rounded-md font-medium">
            View Products
          </button>
        </div>

      </div>
    </section>
  )
}
