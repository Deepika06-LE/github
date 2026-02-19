async function getGitHubProfile() {
  const username = document.getElementById("username-input").value.trim();
  const info = document.getElementById("profile-info");

  if (!username) {
    info.innerHTML = "<p>Please enter a username.</p>";
    return;
  }

  try {
    const res = await fetch(`https://api.github.com/users/${username}`);
    const data = await res.json();

    if (data.message === "Not Found") {
      info.innerHTML = "<p>❌ User not found.</p>";
      return;
    }

    info.innerHTML = `
      <img src="${data.avatar_url}" alt="Avatar">
      <p><strong>Name:</strong> ${data.name || "N/A"}</p>
      <p><strong>Bio:</strong> ${data.bio || "N/A"}</p>
      <p><strong>Repos:</strong> ${data.public_repos}</p>
      <p><strong>Followers:</strong> ${data.followers}</p>
      <p><a href="${data.html_url}" target="_blank">View on GitHub</a></p>
    `;
  } catch (err) {
    info.innerHTML = `<p>❌ Error loading data</p>`;
  }
}
