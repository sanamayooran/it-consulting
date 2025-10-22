export default function Hero() {
  return (
    <section id="home" className="pt-24 pb-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Transform Your Business with IT Excellence
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-blue-100">
          Expert IT consulting services to drive your digital transformation
        </p>
        <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
          Get Started
        </button>
      </div>
    </section>
  );
}