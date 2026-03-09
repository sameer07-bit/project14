import React from 'react'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-200">

      {/* Navbar */}
      <div className="bg-purple-700 text-white p-4 shadow-md">
        <h1 className="text-xl font-bold text-center">
          KL University - Student Attendance
        </h1>

        <div className="mt-2 text-center">
          <p><span className="font-semibold">Name:</span> SHAIK SAMEER AHMED</p>
          <p><span className="font-semibold">Reg No:</span> 2500080004</p>
          <p><span className="font-semibold">Department:</span> AI/DS</p>
        </div>
      </div>

      {/* Attendance Cards */}
      <div className="flex flex-wrap justify-center gap-6 p-6">

        {/* Card 1 */}
        <div className="bg-purple-200 p-6 rounded-lg shadow-lg w-64 text-center">
          <h2 className="font-bold text-lg">Mathematics</h2>
          <p className="text-2xl font-bold text-purple-800 mt-2">82%</p>
        </div>

        {/* Card 2 */}
        <div className="bg-blue-200 p-6 rounded-lg shadow-lg w-64 text-center">
          <h2 className="font-bold text-lg">Data Structures</h2>
          <p className="text-2xl font-bold text-blue-800 mt-2">70%</p>
        </div>

        {/* Card 3 */}
        <div className="bg-pink-200 p-6 rounded-lg shadow-lg w-64 text-center">
          <h2 className="font-bold text-lg">Operating Systems</h2>
          <p className="text-2xl font-bold text-pink-800 mt-2">55%</p>
        </div>

        {/* Card 4 */}
        <div className="bg-teal-200 p-6 rounded-lg shadow-lg w-64 text-center">
          <h2 className="font-bold text-lg">Computer Networks</h2>
          <p className="text-2xl font-bold text-teal-800 mt-2">90%</p>
        </div>

        {/* Card 5 */}
        <div className="bg-indigo-200 p-6 rounded-lg shadow-lg w-64 text-center">
          <h2 className="font-bold text-lg">Database Systems</h2>
          <p className="text-2xl font-bold text-indigo-800 mt-2">65%</p>
        </div>

      </div>
    </div>
  )
}