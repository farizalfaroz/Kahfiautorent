/* app.js — menu HP, lightbox galeri, dan header saat digulir.
   Tanpa library. Dimuat dengan defer. */
(function () {
  "use strict";

  /* ---------- 1. Menu HP ---------- */
  var tombolMenu = document.querySelector(".header__menu");
  var menu = document.getElementById("menu-utama");

  if (tombolMenu && menu) {
    var tutupMenu = function (kembalikanFokus) {
      menu.classList.remove("is-buka");
      tombolMenu.setAttribute("aria-expanded", "false");
      tombolMenu.setAttribute("aria-label", "Buka menu");
      if (kembalikanFokus) tombolMenu.focus();
    };

    tombolMenu.addEventListener("click", function () {
      var terbuka = menu.classList.toggle("is-buka");
      tombolMenu.setAttribute("aria-expanded", terbuka ? "true" : "false");
      tombolMenu.setAttribute("aria-label", terbuka ? "Tutup menu" : "Buka menu");
    });

    // klik tautan menutup menu
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) tutupMenu(false);
    });

    // Esc dan klik di luar menutup menu
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-buka")) tutupMenu(true);
    });
    document.addEventListener("click", function (e) {
      if (!menu.classList.contains("is-buka")) return;
      if (e.target.closest(".nav") || e.target.closest(".header__menu")) return;
      tutupMenu(false);
    });
  }

  /* ---------- 2. Header saat digulir ---------- */
  var header = document.querySelector(".header");
  if (header) {
    var geser = function () {
      header.classList.toggle("is-geser", window.scrollY > 8);
    };
    geser();
    window.addEventListener("scroll", geser, { passive: true });
  }

  /* ---------- 3. Lightbox galeri ---------- */
  var dialog = document.getElementById("lightbox");
  var gambarDialog = dialog ? dialog.querySelector(".lightbox__gambar") : null;
  var tombolTutup = dialog ? dialog.querySelector(".lightbox__tutup") : null;
  var pemicuTerakhir = null;

  if (dialog && gambarDialog && typeof dialog.showModal === "function") {
    document.querySelectorAll("a[data-lightbox]").forEach(function (tautan) {
      tautan.addEventListener("click", function (e) {
        // tanpa JS, tautan tetap membuka file gambar besar
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();

        var gambarKecil = tautan.querySelector("img");
        pemicuTerakhir = tautan;
        gambarDialog.src = tautan.getAttribute("href");
        gambarDialog.alt = gambarKecil ? gambarKecil.alt : "";
        var lebar = tautan.getAttribute("data-lebar");
        var tinggi = tautan.getAttribute("data-tinggi");
        if (lebar && tinggi) {
          gambarDialog.width = lebar;
          gambarDialog.height = tinggi;
        }
        dialog.showModal();
        document.body.style.overflow = "hidden";
        if (tombolTutup) tombolTutup.focus();
      });
    });

    var tutupLightbox = function () {
      dialog.close();
    };

    if (tombolTutup) tombolTutup.addEventListener("click", tutupLightbox);

    // klik latar (di luar gambar) menutup
    dialog.addEventListener("click", function (e) {
      if (e.target === dialog) tutupLightbox();
    });

    dialog.addEventListener("close", function () {
      document.body.style.overflow = "";
      gambarDialog.removeAttribute("src");
      if (pemicuTerakhir) pemicuTerakhir.focus();
    });
  }

  /* ---------- 4. Pemilih admin pada tombol WhatsApp mengambang ---------- */
  var grupWa = document.querySelector(".wa-grup");
  if (grupWa) {
    var tombolWa = grupWa.querySelector(".wa-mengambang");
    var pilihanWa = grupWa.querySelector(".wa-pilihan");
    var tautanPertama = pilihanWa ? pilihanWa.querySelector("a") : null;
    var waTerbuka = false;

    var aturPilihan = function (buka, pindahFokus) {
      if (!pilihanWa || !tombolWa) return;
      waTerbuka = buka;
      pilihanWa.hidden = !buka;
      tombolWa.setAttribute("aria-expanded", buka ? "true" : "false");
      if (buka && pindahFokus && tautanPertama) tautanPertama.focus();
      if (!buka && pindahFokus) tombolWa.focus();
    };

    tombolWa.addEventListener("click", function (e) {
      // tanpa JS, tautan ini tetap membuka WhatsApp
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      aturPilihan(!waTerbuka, true);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && waTerbuka) aturPilihan(false, true);
    });

    document.addEventListener("click", function (e) {
      if (waTerbuka && !e.target.closest(".wa-grup")) aturPilihan(false, false);
    });

    // setelah salah satu admin dipilih, panel ditutup
    if (pilihanWa) {
      pilihanWa.addEventListener("click", function (e) {
        if (e.target.closest("a")) aturPilihan(false, false);
      });
    }
  }
})();
