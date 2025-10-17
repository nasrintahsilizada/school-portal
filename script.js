
function greeting() {
  const welcome = document.getElementById("welcome");
  if (welcome) {
    welcome.textContent = "Welcome, Amina!";
  }
}


const showEmailBtn = document.getElementById("showEmail");
const showPhoneBtn = document.getElementById("showPhone");
const hideContactBtn = document.getElementById("hideContact");
const contactDisplay = document.getElementById("contactDisplay");

if (showEmailBtn) {
  showEmailBtn.addEventListener("click", () => {
    contactDisplay.textContent = "Email: nasrintahsilizada.com";
  });

  showPhoneBtn.addEventListener("click", () => {
    contactDisplay.textContent = "Phone: +93772354443";
  });

  hideContactBtn.addEventListener("click", () => {
    contactDisplay.textContent = "";
  });

  document.getElementById("updateStatus").addEventListener("click", () => {
    const newStatus = document.getElementById("statusInput").value.trim();
    const statusSpan = document.getElementById("status");
    if (newStatus) {
      statusSpan.innerHTML = newStatus;
      document.getElementById("statusInput").value = "";
    }
  });
}

const courses = [
  { name: "Mathematics", grade: "10", details: "Basic Algebra and Geometry" },
  { name: "Physics", grade: "11", details: "Mechanics and Motion" },
  { name: "English", grade: "10", details: "Grammar and Composition" },
];

const courseList = document.getElementById("courseList");
if (courseList) {
  renderCourses();

  document.getElementById("addCourse").addEventListener("click", () => {
    const input = document.getElementById("newCourse");
    const name = input.value.trim();
    if (name) {
      courses.push({ name, grade: "11", details: "Newly added course" });
      renderCourses();
      input.value = "";
    } else {
      alert("Please enter a course name!");
    }
  });
}

function renderCourses() {
  courseList.innerHTML = "";
  for (let c of courses) {
    const div = document.createElement("div");
    div.className = "course-card";
    div.innerHTML = `
      <h4>${c.name}</h4>
      <button class="detailBtn" data-details="${c.details}">Show Details</button>
      <p class="courseDetails"></p>
    `;
    courseList.appendChild(div);
  }

  document.querySelectorAll(".detailBtn").forEach(btn => {
    btn.addEventListener("click", function () {
      const p = this.nextElementSibling;
      p.textContent = this.dataset.details;
    });
  });
}

const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name && email && message) {
      alert("Message sent successfully!");
      form.reset();
    } else {
      alert("Please fill in all fields.");
    }
  });
}
