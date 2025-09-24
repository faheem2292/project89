const Home = () => {
  return (
    <section className="bg-gray-50">
     
      <div className="relative h-screen bg-[url('/bbb.jfif')] bg-cover bg-center flex items-center justify-center">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center text-white px-4">
          <h1 className="text-5xl font-bold mb-4">Build Modern Websites</h1>
          <p className="mb-6 text-lg max-w-xl mx-auto">Next.js 15 + Tailwind CSS = Stunning Websites</p>
          <div className="flex justify-center gap-4">
            <a href="/about" className="px-6 py-3 bg-purple-600 rounded-md hover:bg-purple-500 transition">About Us</a>
            <a href="/contact" className="px-6 py-3 border border-white rounded-md hover:bg-white hover:text-black transition">Contact</a>
          </div>
        </div>
      </div>

 
      <div className="max-w-6xl mx-auto py-20 px-8 grid md:grid-cols-3 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition transform">
          <img src="/jjj.jpg" className="rounded-lg mb-4" alt="Feature 1"/>
          <h3 className="text-xl font-bold mb-2">Fast & Modern</h3>
          <p className="text-gray-600">Optimized websites with lightning-fast performance.</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition transform">
          <img src="/bbb.jfif" className="rounded-lg mb-4" alt="Feature 2"/>
          <h3 className="text-xl font-bold mb-2">Responsive Design</h3>
          <p className="text-gray-600">Looks perfect on desktop, tablet, and mobile devices.</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition transform">
          <img src="/eee.jfif" className="rounded-lg mb-4" alt="Feature 3"/>
          <h3 className="text-xl font-bold mb-2">Easy Maintenance</h3>
          <p className="text-gray-600">Clean code structure, easy updates and enhancements.</p>
        </div>
      </div>

     
      <div className="bg-purple-50 py-20 px-8">
        <h2 className="text-4xl font-bold text-purple-600 text-center mb-12">What People Say</h2>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-6 justify-center">
          <div className="bg-white rounded-xl p-6 shadow-lg text-center flex-1 hover:scale-105 transition transform">
            <img src="/ccc.jfif" className="w-16 h-16 rounded-full mx-auto mb-4" alt="User 1"/>
            <p className="text-gray-700 mb-2">"Amazing work! Highly recommended."</p>
            <p className="font-bold text-purple-600">John D.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center flex-1 hover:scale-105 transition transform">
            <img src="/desert.jfif" className="w-16 h-16 rounded-full mx-auto mb-4" alt="User 2"/>
            <p className="text-gray-700 mb-2">"Beautiful design and fast delivery."</p>
            <p className="font-bold text-purple-600">Sara W.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center flex-1 hover:scale-105 transition transform">
            <img src="/forest.jfif" className="w-16 h-16 rounded-full mx-auto mb-4" alt="User 3"/>
            <p className="text-gray-700 mb-2">"Highly professional team."</p>
            <p className="font-bold text-purple-600">Mike L.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
