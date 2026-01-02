// Simple auth toggle
const authBox = document.getElementById("authBox");
const authTitle = document.getElementById("authTitle");
const authBtn = document.getElementById("authBtn");
const toggleText = document.getElementById("toggleText");
const nameInput = document.getElementById("name");

// Check "login" status
let isLoggedIn = localStorage.getItem("loggedIn") === "true";
let isLoginMode = isLoggedIn;

function renderAuth() {
  if (isLoginMode) {
    authTitle.innerText = "Login";
    authBtn.innerText = "Login";
    nameInput.style.display = "none";
    toggleText.innerHTML = `Don't have an account? <span class="toggle-link" id="toggleAuth">Sign Up</span>`;
  } else {
    authTitle.innerText = "Sign Up";
    authBtn.innerText = "Sign Up";
    nameInput.style.display = "block";
    toggleText.innerHTML = `Already have an account? <span class="toggle-link" id="toggleAuth">Login</span>`;
  }
  document.getElementById("toggleAuth").addEventListener("click", () => {
    isLoginMode = !isLoginMode;
    renderAuth();
  });
}

renderAuth();

// Placeholder login/signup
authBtn.addEventListener("click", () => {
  if (isLoginMode) {
    alert("Logged in!");
    localStorage.setItem("loggedIn", true);
  } else {
    alert("Signed up!");
    localStorage.setItem("loggedIn", true);
  }
  location.reload();
});

// OAuth URLs (replace YOUR_CLIENT_ID and REDIRECT_URI with actual values)
const googleOAuthURL =
  "https://accounts.google.com/o/oauth2/v2/auth?client_id=YOUR_GOOGLE_CLIENT_ID&redirect_uri=YOUR_REDIRECT_URI&response_type=token&scope=email profile";
const facebookOAuthURL =
  "https://www.facebook.com/v15.0/dialog/oauth?client_id=YOUR_FACEBOOK_CLIENT_ID&redirect_uri=YOUR_REDIRECT_URI&response_type=token&scope=email,public_profile";
const appleOAuthURL =
  "https://appleid.apple.com/auth/authorize?client_id=YOUR_APPLE_CLIENT_ID&redirect_uri=YOUR_REDIRECT_URI&response_type=code id_token&scope=name email";

document.getElementById("googleBtn").addEventListener("click", () => {
  window.location.href = googleOAuthURL;
});

document.getElementById("facebookBtn").addEventListener("click", () => {
  window.location.href = facebookOAuthURL;
});

document.getElementById("appleBtn").addEventListener("click", () => {
  window.location.href = appleOAuthURL;
});
