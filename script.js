const toggleBtn = document.getElementById("darkToggle");
const posts = document.querySelectorAll(".blog-card");
const pagination = document.getElementById("pagination");

const postsPerPage = 3;
let currentPage = 1;

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

function showPage(page) {
  currentPage = page;
  posts.forEach((post, index) => {
    post.style.display =
      index >= (page - 1) * postsPerPage &&
      index < page * postsPerPage
        ? "block"
        : "none";
  });

  updatePagination();
}

function updatePagination() {
  pagination.innerHTML = "";
  const pageCount = Math.ceil(posts.length / postsPerPage);

  for (let i = 1; i <= pageCount; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;
    if (i === currentPage) btn.classList.add("active");
    btn.addEventListener("click", () => showPage(i));
    pagination.appendChild(btn);
  }
}

showPage(1);
