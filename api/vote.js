
// === Cookie helpers ===
function setCookie(name, value, days) {
  const d = new Date();
  d.setTime(d.getTime() + (days*24*60*60*1000));
  document.cookie = `${name}=${value};expires=${d.toUTCString()};path=/`;
}
function getCookie(name) {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? match[2] : null;
}

// === Config ===
const BACKEND_URL = "https://your-vercel-or-netlify-url/api/vote";

// Submit vote
async function submitVote(choice) {
  if (getCookie('alreadyVoted')) {
    alert("You’ve already voted on this browser.");
    return;
  }

  try {
    await fetch(BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ choice })
    });

    setCookie('alreadyVoted', 'yes', 365);
    alert("Thanks — your vote was recorded!");
    loadResults();
  } catch (err) {
    console.error(err);
    alert("Error submitting vote.");
  }
}

// Load live results
async function loadResults() {
  try {
    const resp = await fetch(BACKEND_URL);
    const data = await resp.json();
    const container = document.getElementById("results-container");
    container.innerHTML = "";

    for (const [choice, count] of Object.entries(data.counts)) {
      const div = document.createElement("div");
      div.textContent = `${choice}: ${count}`;
      container.appendChild(div);
    }
  } catch (err) {
    console.error("Error loading results", err);
  }
}

// Initial load
document.addEventListener("DOMContentLoaded", loadResults);


<!-- Voting buttons -->
<button onclick="submitVote('Option A')">Vote A</button>
<button onclick="submitVote('Option B')">Vote B</button>
<button onclick="submitVote('Option C')">Vote C</button>

<!-- Live results -->
<div id="results-container"></div>
