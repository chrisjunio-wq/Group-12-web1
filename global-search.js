(function () {
    const SEARCH_INDEX = [
        {
            title: "Department Preview Home",
            url: "1.index.html",
            category: "Simple Page",
            description: "Main preview page with department hero, highlights, and entry point into the mini website.",
            keywords: "index home preview department hero features labs faculty innovation apply"
        },
        {
            title: "Student Profile Page",
            url: "2.profile.html",
            category: "Simple Page",
            description: "Student profile with bio, skills, strengths, hobbies, and contact details.",
            keywords: "profile student beatrice skills hobbies bio strengths development photography"
        },
        {
            title: "Favorite Things List Page",
            url: "3.favorites.html",
            category: "Simple Page",
            description: "Ordered and unordered lists for favorite movies, foods, games, and notes.",
            keywords: "favorites list movies foods games planner notes remember ordered unordered"
        },
        {
            title: "Weekly Department Timetable",
            url: "4.timetable.html",
            category: "Simple Page",
            description: "Weekly class timetable showing department learning sessions and labs.",
            keywords: "timetable schedule data structures algorithms database systems web development networks cybersecurity machine learning cloud computing"
        },
        {
            title: "Useful Links Page",
            url: "5.links.html",
            category: "Simple Page",
            description: "Learning and productivity links including GitHub, Coursera, Khan Academy, and Google Scholar.",
            keywords: "links resources github coursera khan academy google scholar notion stack overflow"
        },
        {
            title: "Student Registration Form",
            url: "6registration.html",
            category: "Simple Page",
            description: "Registration support form for student details and semester processing.",
            keywords: "registration form student details semester processing address submit portal login"
        },
        {
            title: "IT Department Home",
            url: "site-home.html",
            category: "Mini Website",
            description: "Department overview, highlights, news, events, research visibility, and support services.",
            keywords: "department home news events highlights programs faculty research student services admissions support"
        },
        {
            title: "Undergraduate Programs",
            url: "site-products.html#undergraduate-programs",
            category: "Programs",
            description: "Undergraduate programs with clickable course units for BIT, Computer Science, and Information Systems.",
            keywords: "undergraduate programs bachelor information technology bachelor computer science bachelor information systems course units structured programming database systems web application development computer networks software engineering internship project"
        },
        {
            title: "Postgraduate Programs",
            url: "site-products.html#postgraduate-programs",
            category: "Programs",
            description: "Postgraduate Diploma and Master of Information Technology course offerings and units.",
            keywords: "postgraduate programs masters master information technology postgraduate diploma advanced database administration cloud computing dissertation thesis research seminar cybersecurity management"
        },
        {
            title: "Program Details",
            url: "site-product-details.html",
            category: "Programs",
            description: "Detailed overview of the Bachelor of Information Technology including entry requirements and outcomes.",
            keywords: "program details bachelor information technology entry requirements graduate capabilities career outcomes practical learning research alignment"
        },
        {
            title: "Admissions Support",
            url: "site-upload.html",
            category: "Admissions",
            description: "Admissions guidance, required documents, deadlines, and inquiry support.",
            keywords: "admissions apply application documents deadlines requirements inquiry form academic documents identification support"
        },
        {
            title: "Faculty and Research",
            url: "site-admin.html",
            category: "Faculty",
            description: "Lecturer profiles, qualifications, research interests, projects, seminars, and publications.",
            keywords: "faculty research lecturers staff profiles qualifications publications seminar innovation mentorship projects cybersecurity software engineering"
        },
        {
            title: "Student Portal Services",
            url: "site-dashboard.html",
            category: "Portal",
            description: "Portal services, downloadable forms, notices, event registration, and student support tools.",
            keywords: "student portal downloads notices course registration resources forms support deadlines self service"
        },
        {
            title: "Department Contact Desk",
            url: "site-chat.html",
            category: "Contact",
            description: "Contact information, office location, phone, email, FAQs, and inquiry form.",
            keywords: "contact phone email office admissions desk hod student support inquiry form frequently asked questions"
        },
        {
            title: "Portal Login",
            url: "site-login.html",
            category: "Portal",
            description: "Login page for students accessing departmental services and account support.",
            keywords: "portal login sign in password account support student services"
        },
        {
            title: "Department Application Form",
            url: "site-register.html",
            category: "Admissions",
            description: "Application form for students applying to department programs.",
            keywords: "apply application form admissions program of interest academic background submit application"
        }
    ];

    const FEATURED_RESULTS = [
        "site-home.html",
        "site-products.html#undergraduate-programs",
        "site-products.html#postgraduate-programs",
        "site-admin.html",
        "site-dashboard.html",
        "site-chat.html"
    ];

    function normalize(value) {
        return (value || "").toLowerCase().trim();
    }

    function scoreItem(item, terms) {
        const title = normalize(item.title);
        const description = normalize(item.description);
        const category = normalize(item.category);
        const keywords = normalize(item.keywords);
        let score = 0;

        for (const term of terms) {
            let termScore = 0;

            if (title.startsWith(term)) termScore += 80;
            else if (title.includes(term)) termScore += 55;

            if (category.includes(term)) termScore += 24;
            if (keywords.includes(term)) termScore += 28;
            if (description.includes(term)) termScore += 14;

            if (!termScore) return 0;
            score += termScore;
        }

        return score;
    }

    function getResults(query) {
        const normalized = normalize(query);

        if (!normalized) {
            return FEATURED_RESULTS
                .map((url) => SEARCH_INDEX.find((item) => item.url === url))
                .filter(Boolean);
        }

        const terms = normalized.split(/\s+/).filter(Boolean);

        return SEARCH_INDEX
            .map((item) => ({ item, score: scoreItem(item, terms) }))
            .filter((entry) => entry.score > 0)
            .sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title))
            .slice(0, 8)
            .map((entry) => entry.item);
    }

    function buildSearchUI() {
        const nav = document.querySelector(".site-nav, .top-nav");
        if (!nav) return;

        const host = document.createElement("div");
        host.className = "global-search-host";
        host.innerHTML = `
            <p class="global-search-caption">Search all pages and the mini website</p>
            <div class="global-search-shell">
                <label class="global-search-field" aria-label="Search all pages and mini website">
                    <span class="global-search-icon" aria-hidden="true">&#128269;</span>
                    <input class="global-search-input" type="search" placeholder="Search all pages, programs, units, faculty, portal, contact..." autocomplete="off">
                </label>
                <button class="global-search-clear" type="button" hidden>Clear</button>
            </div>
            <div class="global-search-results" hidden></div>
        `;

        nav.insertAdjacentElement("afterend", host);

        const input = host.querySelector(".global-search-input");
        const clearButton = host.querySelector(".global-search-clear");
        const results = host.querySelector(".global-search-results");

        function render(items, query) {
            results.innerHTML = "";

            if (!items.length) {
                const empty = document.createElement("div");
                empty.className = "global-search-empty";
                empty.textContent = `No pages matched "${query}". Try words like programs, faculty, timetable, portal, or admissions.`;
                results.appendChild(empty);
                results.hidden = false;
                return;
            }

            items.forEach((item) => {
                const link = document.createElement("a");
                link.className = "global-search-result";
                link.href = item.url;
                link.innerHTML = `
                    <div class="global-search-meta">
                        <span class="global-search-category">${item.category}</span>
                        <span class="global-search-url">${item.url}</span>
                    </div>
                    <span class="global-search-title">${item.title}</span>
                    <span class="global-search-description">${item.description}</span>
                `;
                results.appendChild(link);
            });

            results.hidden = false;
        }

        function refresh() {
            const query = input.value.trim();
            clearButton.hidden = !query;
            render(getResults(query), query);
        }

        input.addEventListener("focus", refresh);
        input.addEventListener("input", refresh);

        input.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                const firstLink = results.querySelector(".global-search-result");
                if (firstLink) {
                    event.preventDefault();
                    window.location.href = firstLink.href;
                }
            }

            if (event.key === "Escape") {
                results.hidden = true;
                input.blur();
            }
        });

        clearButton.addEventListener("click", () => {
            input.value = "";
            clearButton.hidden = true;
            render(getResults(""), "");
            input.focus();
        });

        document.addEventListener("click", (event) => {
            if (!host.contains(event.target)) {
                results.hidden = true;
            }
        });

        document.addEventListener("keydown", (event) => {
            const target = event.target;
            const isTyping =
                target.tagName === "INPUT" ||
                target.tagName === "TEXTAREA" ||
                target.isContentEditable;

            if (!isTyping && event.key === "/") {
                event.preventDefault();
                input.focus();
                refresh();
            }
        });

        refresh();
    }

    document.addEventListener("DOMContentLoaded", buildSearchUI);
})();
