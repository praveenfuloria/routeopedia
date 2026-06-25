let isAuthenticated = false;
let currentUser = null;

try {
  const storeAuth = sessionStorage.getItem("demoAuth");
  if (storeAuth) {
    const authData = JSON.parse(storeAuth);
    isAuthenticated = authData.isAuthenticated;
    currentUser = authData.currentUser;
  }
} catch (error) {
  console.error("Could not store the information", error);
}

function getAuthState() {
  return { isAuthenticated, currentUser };
}
function setAuthState(auth, user = null) {
  ((isAuthenticated = auth), (currentUser = user));
  try {
    sessionStorage.setItem(
      "demoAuth",
      JSON.stringify({ isAuthenticated, currentUser }),
    );
  } catch (error) {
    console.error("Could not store the information", error);
  }
}

function hasRoles(role) {
  return currentUser?.role == role;
}

function hasAnyRole(roles) {
  return roles.includes(currentUser?.role);
}

function logout() {
  setAuthState(false, null);
  try {
    sessionStorage.removeItem("demoAuth");
  } catch (error) {
    console.error("Could not store the information", error);
  }
}

export { setAuthState, getAuthState, hasAnyRole, hasRoles, logout };
