import { Link } from "react-router-dom";

function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      
      <form className="w-full max-w-md bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
        
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6">
          Register
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-3 border border-gray-300 rounded-lg mb-4"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border border-gray-300 rounded-lg mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border border-gray-300 rounded-lg mb-4"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          className="w-full p-3 border border-gray-300 rounded-lg mb-4"
        />

        <button className="w-full bg-green-500 text-white p-3 rounded-lg hover:bg-green-600 transition">
          Register
        </button>

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <Link to={"/"}>Login</Link>
        </p>

      </form>
    </div>
  );
}

export default RegisterPage;