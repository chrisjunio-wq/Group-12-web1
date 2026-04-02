(function () {
    const SEARCH_INDEX = [
        {
            url: "site-home.html",
            keywords: "home department website news events highlights student services research visibility"
        },
        {
            url: "site-products.html",
            keywords: "program programs course unit units undergraduate postgraduate software engineering bachelor of software engineering information technology computer science information systems postgraduate diploma master database systems structured programming cloud computing dissertation"
        },
        {
            url: "site-upload.html",
            keywords: "admissions apply application requirements documents deadlines inquiry support"
        },
        {
            url: "site-admin.html",
            keywords: "faculty research lecturers staff publications projects seminars qualifications"
        },
        {
            url: "site-dashboard.html",
            keywords: "student portal downloads forms notices registration resources support"
        },
        {
            url: "site-chat.html",
            keywords: "contact phone email office hod admissions desk inquiry support"
        },
        {
            url: "site-login.html",
            keywords: "portal login sign in password student access account"
        },
        {
            url: "site-register.html",
            keywords: "apply now application form program interest academic background"
        }
    ];

    function normalize(value) {
        return (value || "").toLowerCase().trim();
    }

    function pickDestination(query) {
        const normalized = normalize(query);
        const terms = normalized.split(/\s+/).filter(Boolean);

        if (!terms.length) {
            return "site-home.html";
        }

        let best = SEARCH_INDEX[0];
        let bestScore = -1;

        for (const item of SEARCH_INDEX) {
            const haystack = normalize(item.keywords);
            let score = 0;

            for (const term of terms) {
                if (haystack.includes(term)) {
                    score += haystack.indexOf(term) === 0 ? 3 : 2;
                }
            }

            if (score > bestScore) {
                best = item;
                bestScore = score;
            }
        }

        if (best.url === "site-products.html") {
            return `${best.url}?q=${encodeURIComponent(query)}`;
        }

        return best.url;
    }

    document.addEventListener("DOMContentLoaded", function () {
        const forms = document.querySelectorAll("[data-department-search]");
        const queryValue = new URLSearchParams(window.location.search).get("q") || "";

        forms.forEach(function (form) {
            const input = form.querySelector('input[name="q"]');
            if (!input) return;

            if (window.location.pathname.endsWith("site-products.html") && queryValue) {
                input.value = queryValue;
            }

            form.addEventListener("submit", function (event) {
                event.preventDefault();
                const query = input.value.trim();
                window.location.href = pickDestination(query);
            });
        });
    });
})();
