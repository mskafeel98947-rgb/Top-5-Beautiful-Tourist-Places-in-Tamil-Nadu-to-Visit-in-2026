(function () {
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector("#site-nav");
  const shareStatus = document.querySelector(".share-status");
  const pageUrl = encodeURIComponent(window.location.href);
  const pageTitle = encodeURIComponent(document.title);

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  function setStatus(message) {
    if (shareStatus) {
      shareStatus.textContent = message;
    }
  }

  const shareUrls = {
    whatsapp: "https://wa.me/?text=" + pageTitle + "%20" + pageUrl,
    facebook: "https://www.facebook.com/sharer/sharer.php?u=" + pageUrl,
    twitter: "https://twitter.com/intent/tweet?text=" + pageTitle + "&url=" + pageUrl,
  };

  document.querySelectorAll("[data-share]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      const type = el.getAttribute("data-share");

      if (type === "whatsapp" || type === "facebook" || type === "twitter") {
        event.preventDefault();
        window.open(shareUrls[type], "_blank", "noopener,noreferrer,width=600,height=400");
        return;
      }

      if (type === "copy") {
        event.preventDefault();
        navigator.clipboard
          .writeText(window.location.href)
          .then(function () {
            setStatus("Link copied to clipboard.");
          })
          .catch(function () {
            setStatus("Could not copy — please copy the URL from your browser bar.");
          });
        return;
      }

      if (type === "native" && navigator.share) {
        event.preventDefault();
        navigator
          .share({ title: document.title, url: window.location.href })
          .catch(function () {});
      }
    });
  });

  if (navigator.share) {
    const nativeBtn = document.querySelector('[data-share="native"]');
    if (nativeBtn) {
      nativeBtn.hidden = false;
    }
  }
})();
