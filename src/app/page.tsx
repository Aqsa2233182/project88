export default function Home() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-indigo-700 to-purple-600 text-white text-center px-6">
      <h1 className="text-6xl font-extrabold mb-6">Welcome to AQSA MALIK web</h1>
      <p className="text-lg max-w-2xl mb-6">
        We deliver world-class web development and digital solutions for multinational companies.
      </p>
      <button className="bg-white text-indigo-700 font-bold px-6 py-3 rounded-lg shadow hover:bg-indigo-100 transition">
        Explore More
      </button>
    </div>
  );
}
