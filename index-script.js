window.addEventListener("load", function () {
      setTimeout(function () {
        const loader = document.getElementById("loader");
        const mainContent = document.getElementById("main-content");

        loader.classList.add("hidden-loader");
        mainContent.classList.remove("hidden");
      }, 1000); // loading 3 detik
    });
