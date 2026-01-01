let user = JSON.parse(localStorage.getItem("robsonUser"));
let videos = JSON.parse(localStorage.getItem("robsonVideos")) || [];

const signupBox = document.getElementById("signup");
const appBox = document.getElementById("app");
const videosBox = document.getElementById("videos");

if (user) {
  signupBox.classList.add("hidden");
  appBox.classList.remove("hidden");
}

function signup() {
  const name = document.getElementById("username").value;
  const cat = document.getElementById("favCategory").value;
  if (!name || !cat) {
    alert("Fill all fields");
    return;
  }
  user = { name, cat };
  localStorage.setItem("robsonUser", JSON.stringify(user));
  signupBox.classList.add("hidden");
  appBox.classList.remove("hidden");
}

function addVideo() {
  const title = document.getElementById("title").value;
  const url = document.getElementById("url").value;
  const category = document.getElementById("category").value;

  if (!title || !url) {
    alert("Missing fields");
    return;
  }

  videos.push({
    id: Date.now(),
    title,
    url,
    category
  });

  localStorage.setItem("robsonVideos", JSON.stringify(videos));
  document.getElementById("title").value = "";
  document.getElementById("url").value = "";
  render();
}

function removeVideo(id) {
  videos = videos.filter(v => v.id !== id);
  localStorage.setItem("robsonVideos", JSON.stringify(videos));
  render();
}

function shareVideo(url) {
  if (navigator.share) {
    navigator.share({ title: "Funny Video", url });
  } else {
    alert(url);
  }
}

function render() {
  videosBox.innerHTML = "";
  videos.forEach(v => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <h3>${v.title}</h3>
      <small>${v.category}</small>
      <iframe src="${v.url.replace("watch?v=", "embed/")}" allowfullscreen></iframe>
      <button class="share" onclick="shareVideo('${v.url}')">Share</button>
      <button class="delete" onclick="removeVideo(${v.id})">Delete</button>
    `;
    videosBox.appendChild(div);
  });
}

render();