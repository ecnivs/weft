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

/* Section reveal motion (matches ecnivs.com Reveal timing and reduced-motion invariant) */
const revealNodes = [...document.querySelectorAll("[data-reveal]")];
if (
  revealNodes.length > 0 &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches &&
  "IntersectionObserver" in window
) {
  document.documentElement.dataset.motion = "ready";
  const revealObserver = new IntersectionObserver(
    entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.dataset.visible = "true";
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08 },
  );
  for (const node of revealNodes) {
    const rect = node.getBoundingClientRect();
    if (rect.top < innerHeight * 0.92) {
      node.dataset.visible = "true";
    } else {
      revealObserver.observe(node);
    }
  }
}

/* Command window switcher + copy control */
const commandWindow = document.querySelector("[data-command-window]");
if (commandWindow) {
  const codeEl = document.getElementById("command-snippet");
  const tabs = [...commandWindow.querySelectorAll("[data-snippet]")];
  const copyBtn = commandWindow.querySelector("[data-copy-command]");
  const snippets = {
    cli: "weft encode input.mp4 output.sci\nweft inspect output.sci\nweft decode output.sci 30 frame.ppm",
    rust: "let mut archive = weft::Archive::open(\"clip.sci\")?;\nlet frame = archive.decode_frame(30)?;\nprintln!(\"{}x{} layers\", frame.width(), frame.height());",
    format: "SCI v6 header + rendition table + seek index\nPer-chunk CRC checksums + compact field streams\n48 kHz stereo Ogg Opus audio synchronized to PTS",
  };
  let activeKey = "cli";
  for (const tab of tabs) {
    tab.addEventListener("click", () => {
      const nextKey = tab.dataset.snippet;
      if (!nextKey || !snippets[nextKey]) return;
      activeKey = nextKey;
      for (const item of tabs) {
        item.setAttribute("aria-selected", String(item.dataset.snippet === activeKey));
      }
      if (codeEl) codeEl.textContent = snippets[activeKey];
      if (copyBtn) copyBtn.textContent = "Copy";
    });
  }
  if (copyBtn && codeEl) {
    let resetTimer;
    copyBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(codeEl.textContent || "").then(() => {
        copyBtn.textContent = "Copied";
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1800);
      }).catch(() => {});
    });
  }
}
