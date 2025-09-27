const profileForm = document.getElementById('profile-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const avatarInput = document.getElementById('avatar');
const profilesContainer = document.getElementById('profiles-container');

let profiles = JSON.parse(localStorage.getItem('userProfiles')) || [];
let editIndex = null;

// Initial render
document.addEventListener('DOMContentLoaded', () => {
  renderProfiles();
});

// Form Submit
profileForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const avatar = avatarInput.value.trim();

  if (!name || !email || !avatar) return;

  const newProfile = { name, email, avatar };

  if (editIndex !== null) {
    profiles[editIndex] = newProfile;
    editIndex = null;
  } else {
    profiles.push(newProfile);
  }

  saveProfiles();
  renderProfiles();
  profileForm.reset();
});

// Render profiles
function renderProfiles() {
  profilesContainer.innerHTML = "";

  profiles.forEach((profile, index) => {
    const card = document.createElement('div');
    card.className = 'profile-card';

    card.innerHTML = `
      <img src="${profile.avatar}" alt="Avatar">
      <h3>${profile.name}</h3>
      <p>${profile.email}</p>
      <div class="card-actions">
        <button onclick="editProfile(${index})">Edit</button>
        <button onclick="deleteProfile(${index})">Delete</button>
        <button onclick="loginProfile(${index})">Login</button>
      </div>
    `;

    profilesContainer.appendChild(card);
  });
}

// Edit
window.editProfile = function(index) {
  const profile = profiles[index];
  nameInput.value = profile.name;
  emailInput.value = profile.email;
  avatarInput.value = profile.avatar;
  editIndex = index;
};

// Delete
window.deleteProfile = function(index) {
  if (confirm("Delete this profile?")) {
    profiles.splice(index, 1);
    saveProfiles();
    renderProfiles();

    const current = JSON.parse(sessionStorage.getItem('currentUser'));
    if (current && current.email === profiles[index]?.email) {
      sessionStorage.removeItem('currentUser');
    }
  }
};

// Login
window.loginProfile = function(index) {
  const profile = profiles[index];
  sessionStorage.setItem('currentUser', JSON.stringify(profile));
  alert(`Logged in as ${profile.name}`);
};

// Save to localStorage
function saveProfiles() {
  localStorage.setItem('userProfiles', JSON.stringify(profiles));
}
