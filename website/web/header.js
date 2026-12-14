const header = document.querySelector(".site-header");
const nav = document.getElementById("site-navigation");
const toggle = header?.querySelector(".nav-toggle");
const productsRoot = document.getElementById("weft-products-menu");
const productsTrigger = document.getElementById("weft-products-trigger");
const productsPanel = document.getElementById("weft-products-panel");

function setProductsOpen(open) {
  if (!productsRoot || !productsTrigger || !productsPanel) return;
  productsPanel.hidden = !open;
  productsTrigger.setAttribute("aria-expanded", String(open));
  if (open) setNavOpen(false);
}

function setNavOpen(open) {
  if (!header || !toggle) return;
  header.dataset.navOpen = String(open);
  toggle.setAttribute("aria-expanded", String(open));
  if (open && productsPanel && !productsPanel.hidden) setProductsOpen(false);
}

if (header && toggle && nav) {
  header.dataset.navReady = "true";
  header.dataset.navOpen = "false";
  toggle.addEventListener("click", event => {
    event.stopPropagation();
    setNavOpen(header.dataset.navOpen !== "true");
  });
  for (const link of nav.querySelectorAll("a")) {
    link.addEventListener("click", () => setNavOpen(false));
  }
}

if (productsRoot && productsTrigger && productsPanel) {
  productsTrigger.addEventListener("click", event => {
    event.stopPropagation();
    setProductsOpen(productsPanel.hidden);
  });
  productsPanel.addEventListener("click", event => {
    if (event.target.closest("a[href]")) setProductsOpen(false);
  });
}

document.addEventListener("click", event => {
  if (productsRoot && productsPanel && !productsPanel.hidden && !productsRoot.contains(event.target)) {
    setProductsOpen(false);
  }
  if (header && header.dataset.navOpen === "true" && !header.contains(event.target)) {
    setNavOpen(false);
  }
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  if (productsPanel && !productsPanel.hidden) {
    setProductsOpen(false);
    productsTrigger?.focus();
  }
  if (header && header.dataset.navOpen === "true") {
    setNavOpen(false);
    toggle?.focus();
  }
});
