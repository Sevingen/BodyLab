(function () {
    const button = document.getElementById("hamburgerMenuBtn");
    const menu = document.getElementById("siteMenu");

    if (!button || !menu) return;

    function setMenu(open) {
        button.setAttribute("aria-expanded", String(open));
        button.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
        menu.classList.toggle("acik", open);
    }

    button.addEventListener("click", function (event) {
        event.stopPropagation();
        setMenu(button.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("click", function (event) {
        if (!menu.classList.contains("acik")) return;
        if (!menu.contains(event.target) && !button.contains(event.target)) {
            setMenu(false);
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            setMenu(false);
            button.focus();
        }
    });

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenu(false));
    });
})();
