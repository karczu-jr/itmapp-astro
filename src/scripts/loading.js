document.addEventListener("DOMContentLoaded", () => {
    // Po załadowaniu strony robimy fade-in
    document.body.classList.add("loaded");

    // Pobieramy wszystkie linki
    document.querySelectorAll("a[href]").forEach(link => {
        const href = link.getAttribute("href");

        // Pomijamy linki z # oraz target _blank
        if (
            link.getAttribute("target") === "_blank" ||
            !href ||
            href.startsWith("#")
        ) {
            return;
        }

        link.addEventListener("click", e => {
            e.preventDefault();
            const url = link.href;

            // Dodaj fade-out
            document.body.classList.add("fade-out");

            // Po animacji przechodzimy na stronę
            setTimeout(() => {
                window.location = url;
            }, 400); // ➜ musi być równy transition z CSS
        });
    });
});