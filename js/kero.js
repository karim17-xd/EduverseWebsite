
function loadProfile() {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    if (!user) return;

    document.getElementById("firstName").value = user.firstName || "";
    document.getElementById("lastName").value = user.lastName || "";
    document.getElementById("userName").value = user.username || "";
    document.getElementById("email").value = user.email || "";
    document.getElementById("password").value = user.password || "";

    document.getElementById("fullName").innerText =
        (user.firstName || "") + " " + (user.lastName || "");

    document.getElementById("username").innerText = user.username || "";
    document.getElementById("emailView").innerText = user.email || "";
}

function saveProfile() {
    const user = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        username: document.getElementById("userName").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    localStorage.setItem("currentUser", JSON.stringify(user));
    loadProfile();
    alert("Profile Updated Successfully!");
}

/* ================= THEME ================= */
document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("ChangeTheme");
    const icon = btn.querySelector("i");

    // Load saved theme
    const saved = localStorage.getItem("theme") || "dark";
    document.documentElement.setAttribute("data-theme", saved);

    icon.className = saved === "light"
        ? "fa-solid fa-sun"
        : "fa-solid fa-moon";

    btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");

        if (current === "dark") {
            document.documentElement.setAttribute("data-theme", "light");
            localStorage.setItem("theme", "light");
            icon.className = "fa-solid fa-sun";
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.setItem("theme", "dark");
            icon.className = "fa-solid fa-moon";
        }
    });


});
// Logout functionality

document.getElementById('logoutBtn').addEventListener('click', function () {


    localStorage.clear();
    sessionStorage.clear();


    alert("You have been logged out.");
    window.location.href = "index.html";
});



let currentId = 'kUMe1FH4CHE';

/*
  hna a7na 3mlna function bta3t el change lesson w el function da by5ly el user ybadel ben el lessons w kaman by5ly el video ytbda2 lma el user ydoos 3la el play button
 */
function changeLesson(id, title, meta, el) {
    currentId = id;
    document.getElementById('mainTitle').innerText = title;
    document.getElementById('lessonMeta').innerText = ` ${meta}`;

    // active state for lesson
    document.querySelectorAll('.lesson-row').forEach(r => r.classList.remove('active'));
    el.classList.add('active');

    // reset video
    const cover = document.getElementById('videoCover');
    const iframe = document.getElementById('videoIframe');
    iframe.src = "";
    cover.style.display = 'flex';
    cover.style.backgroundImage = `url('https://img.youtube.com/vi/${id}/maxresdefault.jpg')`;
}

/**
 * bna2olak hna el function da bt5ly el video ytbda2 lma el user ydoos 3la el play button w kaman by5ly el cover y5fa
 */
function startVideo() {
    const cover = document.getElementById('videoCover');
    const iframe = document.getElementById('videoIframe');
    iframe.src = `https://www.youtube.com/embed/${currentId}?autoplay=1`;
    cover.style.display = 'none';
}

/**
 * وظيفة التبديل بين التبويبات (Overview / Resources)
 */
function switchTab(type, event) {
    const content = document.getElementById('tabContent');

    if (type === 'res') {
        content.innerHTML = `
            <h4 style="margin-bottom:10px">Learning Materials:</h4>
            <ul style="color: var(--text-dim); margin-left: 20px; line-height: 2;">
                <li><a href="https://www.w3schools.com/html/" target="_blank" style="color:var(--accent-green)">W3Schools HTML Documentation</a></li>
                <li><a href="https://developer.mozilla.org/en-US/docs/Web/HTML" target="_blank" style="color:var(--accent-green)">MDN Web Docs</a></li>
            </ul>`;
    } else {
        content.innerHTML = `
            <p style="color: var(--text-dim); line-height: 1.6;">
                In this lesson, you will learn the core foundations of Web Development. We'll start by understanding how HTML structures the web.
            </p>`;
    }

    // tab switching active state
    document.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
    event.currentTarget.classList.add('active');
}
