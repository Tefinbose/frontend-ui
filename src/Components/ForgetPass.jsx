import { Link } from "react-router-dom";

function ForgetPass() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      
      <form className="w-full max-w-md bg-white p-6 sm:p-8 rounded-2xl shadow-lg">
        
        <h2 className="text-2xl font-bold text-center mb-6">
          Reset Password
        </h2>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full p-3 border border-gray-300 rounded-lg mb-4"
        />

        <button className="w-full bg-purple-500 text-white p-3 rounded-lg hover:bg-purple-600 transition">
          Send Reset Link
        </button>

        <p className="text-sm text-center mt-4">
          <Link to="/" className="text-blue-500 hover:underline">
            Back to Login
          </Link>
        </p>

      </form>
    </div>
  );
}

export default ForgetPass;