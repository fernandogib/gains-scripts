/**
 * Minimal Variant Dropdown (open/close/select only)
 * -------------------------------------------------
 * No pricing, no cart, no checkout logic — just the dropdown UI behavior.
 * Works on any element matching: [os-component="variant-dropdown"]
 * Expects this structure inside it:
 *   [os-element="dropdown-toggle"]  - the clickable header showing the current selection
 *   [os-element="dropdown-menu"]    - the menu that shows/hides
 *   [os-element="dropdown-item"]    - each selectable option (with a "selected" class on the active one)
 *
 * CHANGE FROM PREVIOUS VERSION:
 * updatePosition() no longer flips the menu upward when there isn't enough
 * space below — it always opens downward. If the menu is taller than the
 * remaining viewport space, it gets a max-height + internal scroll instead
 * of covering other page content (e.g. a sticky countdown banner on mobile).
 *
 * Place this in "before body" / footer custom code (NOT head) since it
 * needs the dropdown HTML to already exist on the page.
 */
(() => {
  "use strict";

  class VariantDropdown {
    constructor(root) {
      this.root = root;
      this.toggle = root.querySelector('[os-element="dropdown-toggle"]');
      this.menu = root.querySelector('[os-element="dropdown-menu"]');
      this.items = Array.from(
        root.querySelectorAll('[os-element="dropdown-item"]')
      );
      this.isOpen = false;

      if (!this.toggle || !this.menu || !this.items.length) {
        console.warn("VariantDropdown: required elements not found", root);
        return;
      }

      this.bindEvents();
      VariantDropdown.instances.add(this);
    }

    bindEvents() {
      this.toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        this.isOpen ? this.close() : this.open();
      });

      this.items.forEach((item) => {
        item.addEventListener("click", (e) => {
          e.stopPropagation();
          this.select(item);
        });
      });

      // Keyboard support
      this.toggle.addEventListener("keydown", (e) => {
        if (!this.isOpen && e.key === "Enter") {
          e.preventDefault();
          this.open();
        } else if (this.isOpen && e.key === "Escape") {
          e.preventDefault();
          this.close();
        }
      });

      // Close when clicking outside
      document.addEventListener("click", (e) => {
        if (!this.root.contains(e.target)) this.close();
      });

      // Re-clamp height on resize/orientation change while open
      window.addEventListener("resize", () => {
        if (this.isOpen) this.updatePosition();
      });
    }

    open() {
      VariantDropdown.closeAll();
      this.isOpen = true;
      this.toggle.classList.add("active");
      this.menu.classList.add("show");
      this.toggle.setAttribute("aria-expanded", "true");
      this.updatePosition();
    }

    close() {
      if (!this.isOpen) return;
      this.isOpen = false;
      this.toggle.classList.remove("active");
      this.menu.classList.remove("show");
      this.toggle.setAttribute("aria-expanded", "false");
      this.menu.classList.remove("position-below");
      this.menu.style.maxHeight = "";
      this.menu.style.overflowY = "";
    }

    updatePosition() {
      // Always open downward — no more flipping to "position-above".
      this.menu.classList.add("position-below");
      this.menu.style.top = `${this.toggle.offsetHeight + 4}px`;
      this.menu.style.bottom = "auto";

      // If there isn't enough room below the toggle to show the full menu,
      // clamp its height and let it scroll internally instead of spilling
      // over other page content (e.g. a sticky banner above it).
      const toggleRect = this.toggle.getBoundingClientRect();
      const spaceBelow = window.innerHeight - toggleRect.bottom;
      const safeMargin = 16; // px breathing room from the bottom edge
      const available = Math.max(120, spaceBelow - safeMargin); // never smaller than 120px

      this.menu.style.maxHeight = `${available}px`;
      this.menu.style.overflowY = "auto";
    }

    select(item) {
      this.items.forEach((i) => i.classList.remove("selected"));
      item.classList.add("selected");
      this.updateToggleContent(item);
      this.close();

      // Fire a plain DOM event so other scripts on the page (or a future
      // pricing/cart script) can listen for the change without this file
      // needing to know anything about them.
      const value =
        item.getAttribute("data-value") ||
        item.getAttribute("os-variant-value") ||
        item.textContent.trim();

      this.root.dispatchEvent(
        new CustomEvent("variant-dropdown:change", {
          bubbles: true,
          detail: { value, item },
        })
      );
    }

    updateToggleContent(item) {
      const toggleContent = this.toggle.querySelector(
        ".os-card__toggle-option"
      );
      const itemContent = item.querySelector(".os-card__toggle-option");
      if (toggleContent && itemContent) {
        toggleContent.innerHTML = itemContent.innerHTML;
      }
    }

    static closeAll() {
      VariantDropdown.instances.forEach((d) => d.close());
    }
  }
  VariantDropdown.instances = new Set();

  function init() {
    document
      .querySelectorAll('[os-component="variant-dropdown"]')
      .forEach((el) => new VariantDropdown(el));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.VariantDropdown = VariantDropdown;
})();
