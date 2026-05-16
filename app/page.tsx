"use client";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-6">
      <h1 className="text-4xl font-bold text-gray-900">Det fungerer!</h1>
      <p className="text-lg text-gray-600">
        Eg har sett opp Claude Code, GitHub og Vercel.
      </p>
      <button
        onClick={() => alert("Hei verda!")}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg font-medium hover:bg-blue-700 transition-colors"
      >
        Trykk her
      </button>
    </main>
  );
}
