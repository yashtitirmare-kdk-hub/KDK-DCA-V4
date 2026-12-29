
/* ==================================================
   CAREERS & OPPORTUNITIES
   Complete JavaScript
================================================== */


/* ================================================
   1. SVG ICON LIBRARY
================================================ */

const careerIconLibrary = {

    users: `
        <svg viewBox="0 0 24 24" fill="none"
             stroke-width="1.8"
             stroke-linecap="round"
             stroke-linejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="10" cy="7" r="4"/>
            <path d="M20 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
    `,

    building: `
        <svg viewBox="0 0 24 24" fill="none"
             stroke-width="1.8"
             stroke-linecap="round"
             stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2"/>
            <path d="M9 21V9h6v12"/>
            <path d="M7 7h.01M17 7h.01M7 11h.01M17 11h.01M7 15h.01M17 15h.01"/>
        </svg>
    `,

    chart: `
        <svg viewBox="0 0 24 24" fill="none"
             stroke-width="1.8"
             stroke-linecap="round"
             stroke-linejoin="round">
            <path d="M3 3v18h18"/>
            <path d="m19 9-5 5-4-4-5 5"/>
            <path d="M15 9h4v4"/>
        </svg>
    `,

    'file-check': `
        <svg viewBox="0 0 24 24" fill="none"
             stroke-width="1.8"
             stroke-linecap="round"
             stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <path d="M14 2v6h6"/>
            <path d="m8 15 2.5 2.5L16 12"/>
        </svg>
    `

};


/* ================================================
   2. INITIALIZE ICONS
================================================ */

function initializeCareerIcons() {

    document.querySelectorAll(
        '.career-icon[data-icon]'
    ).forEach(iconElement => {

        const iconName = iconElement.dataset.icon;

        if (careerIconLibrary[iconName]) {

            iconElement.innerHTML =
                careerIconLibrary[iconName];

        }

    });

}


/* ================================================
   3. COMPANY LOGO DATA
================================================ */

const careerCompanies = [

    {
        name: 'Hewlett Packard Enterprise',
        slug: 'hewlettpackardenterprise',
        color: '01A982'
    },

    {
        name: 'Infosys',
        slug: 'infosys',
        color: '007CC3'
    },

    {
        name: 'Wipro',
        slug: 'wipro',
        color: '6040B0'
    },

    {
        name: 'TCS',
        slug: 'tcs',
        color: '0056B3'
    },

    {
        name: 'Accenture',
        slug: 'accenture',
        color: 'A100FF'
    },

    {
        name: 'Cognizant',
        slug: 'cognizant',
        color: '1A4CA1'
    },

    {
        name: 'Hexaware',
        slug: 'hexaware',
        color: '00AEEF'
    },

    {
        name: 'Blue Dart',
        slug: 'bluedart',
        color: '0066B3'
    },

    {
        name: 'Microsoft',
        slug: 'microsoft',
        color: '737373'
    },

    {
        name: 'Google',
        slug: 'google',
        color: '4285F4'
    },

    {
        name: 'Amazon',
        slug: 'amazon',
        color: 'FF9900'
    },

    {
        name: 'IBM',
        slug: 'ibm',
        color: '1261FE'
    },

    {
        name: 'Adobe',
        slug: 'adobe',
        color: 'FF0000'
    },

    {
        name: 'Oracle',
        slug: 'oracle',
        color: 'F80000'
    },

    {
        name: 'Cisco',
        slug: 'cisco',
        color: '049FD9'
    },

    {
        name: 'Deloitte',
        slug: 'deloitte',
        color: '86BC25'
    },

    {
        name: 'Capgemini',
        slug: 'capgemini',
        color: '0070AD'
    },

    {
        name: 'Tech Mahindra',
        slug: 'techmahindra',
        color: 'E31837'
    },

    {
        name: 'HCLTech',
        slug: 'hcl',
        color: '0070C0'
    },

    {
        name: 'LTIMindtree',
        slug: 'ltimindtree',
        color: '6C2EB9'
    },

    {
        name: 'Indigo',
        slug: 'indigo',
        color: '003399'
    },

    {
        name: 'Hexaware',
        slug: 'hexaware',
        color: '00AEEF'
    }

];


/* ================================================
   4. CREATE COMPANY LOGO CARD
================================================ */

function createCareerCompanyCard(company) {

    const companyCard = document.createElement('div');

    companyCard.className = 'company-logo-card';


    const companyImage = document.createElement('img');

    companyImage.src =
        `https://cdn.simpleicons.org/${company.slug}/${company.color}`;

    companyImage.alt = company.name;

    companyImage.loading = 'lazy';

    companyImage.decoding = 'async';


    // Fallback if company logo is unavailable

    companyImage.onerror = function() {

        const fallback = document.createElement('span');

        fallback.className = 'company-logo-fallback';

        fallback.textContent = company.name;

        this.replaceWith(fallback);

    };


    companyCard.appendChild(companyImage);

    return companyCard;

}


/* ================================================
   5. CREATE INFINITE COMPANY SLIDER
================================================ */

function renderCareerCompanySlider(trackId, reverse = false) {

    const companyTrack =
        document.getElementById(trackId);

    if (!companyTrack) return;


    // Clear old content

    companyTrack.innerHTML = '';


    // Two identical groups create a seamless loop

    const fragment = document.createDocumentFragment();

    for (let group = 0; group < 2; group++) {

        careerCompanies.forEach(company => {

            const logoCard =
                createCareerCompanyCard(company);

            if (group === 1) {

                logoCard.setAttribute('aria-hidden', 'true');

            }

            fragment.appendChild(logoCard);

        });

    }


    companyTrack.appendChild(fragment);

}


/* ================================================
   6. ANIMATED STATISTIC COUNTERS
================================================ */

function animateCareerCounter(element) {

    const target = Number(element.dataset.target);

    const suffix = element.dataset.suffix || '';

    const duration = 1800;

    const startTime = performance.now();


    function updateCounter(currentTime) {

        const elapsed = currentTime - startTime;

        const progress = Math.min(elapsed / duration, 1);


        // Smooth ease-out animation

        const easedProgress =
            1 - Math.pow(1 - progress, 4);


        const currentValue =
            Math.floor(target * easedProgress);


        element.textContent =
            currentValue.toLocaleString('en-IN') + suffix;


        if (progress < 1) {

            requestAnimationFrame(updateCounter);

        } else {

            element.textContent =
                target.toLocaleString('en-IN') + suffix;

        }

    }


    requestAnimationFrame(updateCounter);

}


/* ================================================
   7. COUNTER SCROLL OBSERVER
================================================ */

function initializeCareerCounters() {

    const counterElements =
        document.querySelectorAll('.career-stat-number');


    if (!('IntersectionObserver' in window)) {

        counterElements.forEach(element => {

            const target = Number(element.dataset.target);

            element.textContent =
                target.toLocaleString('en-IN') +
                (element.dataset.suffix || '');

        });

        return;

    }


    const careerCounterObserver =
        new IntersectionObserver(

            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        animateCareerCounter(entry.target);

                        observerInstance.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.5
            }

        );


    counterElements.forEach(element => {

        careerCounterObserver.observe(element);

    });

}


/* ================================================
   8. INITIALIZE CAREERS SECTION
================================================ */

function initializeCareersSection() {

    initializeCareerIcons();


    // First company slider

    renderCareerCompanySlider(
        'companyTrackOne',
        false
    );


    // Second company slider

    renderCareerCompanySlider(
        'companyTrackTwo',
        true
    );


    // Animated counters

    initializeCareerCounters();

}


/* ================================================
   9. DOM READY
================================================ */

if (document.readyState === 'loading') {

    document.addEventListener(
        'DOMContentLoaded',
        initializeCareersSection,
        { once: true }
    );

} else {

    initializeCareersSection();

}
