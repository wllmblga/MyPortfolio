
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const opened = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("open", opened);

        menuToggle.setAttribute(
            "aria-expanded",
            String(opened)
        );

        menuToggle.setAttribute(
            "aria-label",
            opened
                ? "Close navigation menu"
                : "Open navigation menu"
        );

    });



    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuToggle.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    revealItems.forEach(item => {

        revealObserver.observe(item);

    });

} else {

    revealItems.forEach(item => {

        item.classList.add("visible");

    });

}

const sections = document.querySelectorAll("main section[id]");

const menuItems = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    menuItems.forEach(link => {

                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        );

                    });

                }

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );


    sections.forEach(section => {

        sectionObserver.observe(section);

    });

}

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}
