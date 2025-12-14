import { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { LoginForm } from './features/auth/LoginForm';
import { RegisterForm } from './features/auth/RegisterForm';
import { SweetsList } from './features/sweets/SweetsList';
import { AdminDashboard } from './features/admin/AdminDashboard';

function App() {
  const { isAuthenticated, logout } = useAuth();
  const [showLogin, setShowLogin] = useState(true);
  const [showAdmin, setShowAdmin] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sweet-cream to-sweet-blue flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl">
          {showLogin ? (
            <>
              <LoginForm onSuccess={() => {}} />
              <p className="text-center mt-4">
                Don't have an account?{' '}
                <button
                  onClick={() => setShowLogin(false)}
                  className="text-sweet-pink hover:underline"
                >
                  Register
                </button>
              </p>
            </>
          ) : (
            <>
              <RegisterForm onSuccess={() => setShowLogin(true)} />
              <p className="text-center mt-4">
                Already have an account?{' '}
                <button
                  onClick={() => setShowLogin(true)}
                  className="text-sweet-purple hover:underline"
                >
                  Login
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sweet-cream to-sweet-blue">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-sweet-pink">Sweet Beat</h1>
          <div className="space-x-4">
            <button
              onClick={() => setShowAdmin(false)}
              className={`px-4 py-2 rounded-lg ${!showAdmin ? 'bg-sweet-pink text-white' : 'text-gray-600'}`}
            >
              Shop
            </button>
            <button
              onClick={() => setShowAdmin(true)}
              className={`px-4 py-2 rounded-lg ${showAdmin ? 'bg-sweet-purple text-white' : 'text-gray-600'}`}
            >
              Admin
            </button>
            <button
              onClick={logout}
              className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {showAdmin ? <AdminDashboard /> : <SweetsList />}
    </div>
  );
}

export default App;
