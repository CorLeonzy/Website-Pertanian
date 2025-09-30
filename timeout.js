window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  const mainContent = document.getElementById("main-content");

  if (!loader || !mainContent) return;

  setTimeout(() => {
    loader.classList.add("hidden-loader");
    mainContent.classList.remove("hidden");
  }, 500); // Tunda 0,3 detik untuk efek loading
});