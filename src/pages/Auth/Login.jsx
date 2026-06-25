import { getAuthState, setAuthState } from "../../Utility/AuthUtility";
import { useNavigate, useLocation } from "react-router-dom";
function Login() {
  const homeNavigate = useNavigate();
  const prevLocation = useLocation();
  const from = prevLocation.state?.from?.pathname || "/";
  const handleFakeLogin = (role) => {
    const user = {
      admin: { email: "admin@demo.com", role: "admin", name: "admin user" },
      customer: {
        email: "customer@demo.com",
        role: "customer",
        name: "Customer user",
      },
    };
    setAuthState(true, user[role]);
    homeNavigate(from);
  };

  return (
    <div className="container p-4">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4 border rounded p-4 shadow-sm">
          <div className="text-center py-5">
            <h1 className="mb-4">
              <i className="bi bi-shield-lock-fill me-2"></i>
              Login
            </h1>
            <p className="text-muted mb-4">
              Choose your role for demo purposes:
            </p>

            <div className="d-grid gap-3 mb-4">
              <button
                className="btn btn-danger btn-lg"
                onClick={() => handleFakeLogin("admin")}
              >
                <i className="bi bi-person-gear me-2"></i>
                Login as Admin
              </button>
              <button
                className="btn btn-primary btn-lg"
                onClick={() => handleFakeLogin("customer")}
              >
                <i className="bi bi-person-circle me-2"></i>
                Login as Customer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
