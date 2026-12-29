
/* =====================================================
   PLACEMENT ACHIEVERS SECTION
   Complete JavaScript
===================================================== */


/* =====================================================
   1. PLACED STUDENTS DATA
===================================================== */

const placementStudents = [

    {
        name: 'ANJALI DILIP LAMBAT',
        company: 'Hewlettpackard Enterprise',
        location: 'Pune',
        package: 710000,
        image: 'assets/placements/students/student-01.jpeg',
        size: 'featured'
    },
    {
        name: 'JANVI AJAYRAO PETKAR',
        company: 'Infosys',
        location: 'Nagpur',
        package: 650000,
        image: 'assets/placements/students/student-02.jpeg',
        size: 'small'
    },
    {
        name: 'REWA RAJESH BAWANGADE',
        company: 'Wipro',
        location: 'Pune',
        package: 450000,
        image: 'assets/placements/students/student-03.jpeg',
        size: 'tall'
    },
    {
        name: 'HARSH NARENDRA BHIDEKAR',
        company: 'Kinder Soprts LLP',
        location: 'Baner',
        package: 432000,
        image: 'assets/placements/students/student-04.jpg',
        size: 'small'
    },
    {
        name: 'PRANAY SHANKAR GUNDU',
        company: 'Intensity',
        location: 'Delhi',
        package: 400000,
        image: 'assets/placements/students/student-05.jpeg',
        size: 'small'
    },
    {
        name: 'SANIDHI AVINASH GAJBHIYE',
        company: 'Accenture',
        location: 'Nagpur',
        package: 380000,
        image: 'assets/placements/students/student-06.jpeg',
        size: 'small'
    },
    {
        name: 'LALIT DHANRAJ LAKADE',
        company: 'Steel authority of India BSO',
        location: 'Nagpur',
        package: 350000,
        image: 'assets/placements/students/student-07.jpeg',
        size: 'wide'
    },
    {
        name: 'NEHA LEKHRAJ BHOYAR',
        company: 'Novation',
        location: 'Ahmdabad',
        package: 300000,
        image: 'assets/placements/students/student-08.png',
        size: 'small'
    },
    {
        name: 'VAISHNAVI VIJAYRAO SALVE',
        company: 'Blue Dart',
        location: 'Yawatmal',
        package: 300000,
        image: 'assets/placements/students/student-09.jpeg',
        size: 'featured'
    },
    {
        name: 'KHUSHI SUNIL DIWANE',
        company: 'Cognizant',
        location: 'Pune',
        package: 300000,
        image: 'assets/placements/students/student-10.jpg',
        size: 'small'
    },
    {
        name: 'ROHIT RAYBHAN PILLEWAN',
        company: 'Brainwarse',
        location: 'Pune',
        package: 250000,
        image: 'assets/placements/students/student-11.jpeg',
        size: 'tall'
    },
    {
        name: 'SIYA BABUSINGH NAKORIYA',
        company: 'Upgrade',
        location: 'Noida',
        package: 228000,
        image: 'assets/placements/students/student-12.png',
        size: 'small'
    },
    {
        name: 'KAJAL DAMODHAR KACHHWAHA',
        company: 'Upgrade',
        location: 'Noida',
        package: 228000,
        image: 'assets/placements/students/student-13.jpeg',
        size: 'small'
    },
    {
        name: 'KRUTIKA JAYWANT GADHAVE',
        company: 'Upgrade',
        location: 'Noida',
        package: 228000,
        image: 'assets/placements/students/student-14.jpeg',
        size: 'wide'
    },
    {
        name: 'Riddhi Prakash Raut',
        company: 'Upgrade',
        location: 'Noida',
        package: 228000,
        image: 'assets/placements/students/student-15.jpeg',
        size: 'small'
    },
    {
        name: 'NILESH RAVINDRA BURADKAR',
        company: 'Upgrade',
        location: 'Noida',
        package: 228000,
        image: 'assets/placements/students/student-16.jpeg',
        size: 'small'
    },
    {
        name: 'PRACHIKA GANESHRAO DESHMUKH',
        company: 'Upgrade',
        location: 'Noida',
        package: 228000,
        image: 'assets/placements/students/student-17.jpeg',
        size: 'featured'
    },
    {
        name: 'CHETANA RAKESH SHINGH CHOUDHARY',
        company: 'Upgrade',
        location: 'Noida',
        package: 228000,
        image: 'assets/placements/students/student-18.jpeg',
        size: 'small'
    },
    {
        name: 'ANISHA SURESH AWAZE',
        company: 'Upgrade',
        location: 'Noida',
        package: 228000,
        image: 'assets/placements/students/student-19.jpeg',
        size: 'tall'
    },
    {
        name: 'NIKHIL ASHOK WANDHARE',
        company: 'Mahendra Integrated Business Solutions',
        location: 'Nagpur',
        package: 220000,
        image: 'assets/placements/students/student-20.jpg',
        size: 'small'
    },
    {
        name: 'SUYOG GURUDEO SHENDE',
        company: 'Indigo',
        location: 'Nagpur',
        package: 200000,
        image: 'assets/placements/students/student-21.jpeg',
        size: 'small'
    },
    {
        name: 'VAISHNAVI RAJESH SHOBHANE',
        company: 'Tectanise Tecno Create Pvt. Ltd',
        location: 'Nagpur',
        package: 200000,
        image: 'assets/placements/students/student-22.jpg',
        size: 'wide'
    },
    {
        name: 'VISHAKHA MUKUNDRAO CHOPADE',
        company: 'Hexaware',
        location: 'Nagpur',
        package: 200000,
        image: 'assets/placements/students/student-23.jpeg',
        size: 'small'
    },
    {
        name: 'RITIKA AJAY SAYRE',
        company: 'Hexaware',
        location: 'Nagpur',
        package: 200000,
        image: 'assets/placements/students/student-24.jpeg',
        size: 'small'
    },
    {
        name: 'HARSH DILIP LAHANE',
        company: 'Hexaware',
        location: 'Nagpur',
        package: 200000,
        image: 'assets/placements/students/student-25.jpeg',
        size: 'featured'
    },
    {
        name: 'PRAJAKTA KISHORKUMAR SINGH',
        company: 'Hexaware',
        location: 'Nagpur',
        package: 200000,
        image: 'assets/placements/students/student-26.jpeg',
        size: 'small'
    },
    {
        name: 'RUSHIKESH SANJAY MANDOGADE',
        company: 'Edversity',
        location: 'Nagpur',
        package: 200000,
        image: 'assets/placements/students/student-27.jpg',
        size: 'tall'
    },
    {
        name: 'SNEHA SIVARAMAKRUSHNAPRASAD YARLAGADDA',
        company: 'TCS',
        location: 'Nagpur',
        package: 200000,
        image: 'assets/placements/students/student-28.jpeg',
        size: 'small'
    },
    {
        name: 'JAYASHREE WASUDEORAO BAWANKULE',
        company: 'TCS',
        location: 'Nagpur',
        package: 168000,
        image: 'assets/placements/students/student-29.png',
        size: 'wide'
    },
    {
        name: 'SHIWANI REVENDRA AMRUTE',
        company: 'Arihant Hospital',
        location: 'Nagpur',
        package: 150000,
        image: 'assets/placements/students/student-30.jpeg',
        size: 'small'
    }

];



/* =====================================================
   2. FORMAT PACKAGE
===================================================== */

// function formatPlacementPackage(amount) {

//     return (amount / 100000).toFixed(2) + ' LPA';

// }



/* =====================================================
   3. CREATE STUDENT CARD
===================================================== */

function createPlacementCard(student) {

    const placementCard = document.createElement('div');

    placementCard.className =
        `achiever-card ${student.size}`;


    // Student Image

    const placementImage = document.createElement('img');

    placementImage.src = student.image;

    placementImage.alt = student.name;

    placementImage.loading = 'lazy';

    placementImage.onerror = function () {

        this.onerror = null;

        this.src =
            'https://placehold.co/500x600/1b294b/ffffff?text=Student+Photo';

    };


    // Student Details Container

    const placementDetails = document.createElement('div');

    placementDetails.className = 'achiever-details';


    // Placement Tag

    // const placementTag = document.createElement('span');

    // placementTag.className = 'tag';

    // placementTag.textContent = 'Placement Achiever';


    // Student Name

    const placementName = document.createElement('h3');

    placementName.textContent = student.name;


    // Company Name

    const placementCompany = document.createElement('p');

    placementCompany.className = 'company-info';

    placementCompany.textContent = student.company;


    // Location

    const placementLocation = document.createElement('p');

    placementLocation.className = 'location-info';

    placementLocation.textContent =  student.location;


    // Package

    // const placementSalary = document.createElement('p');

    // placementSalary.className = 'salary-info';

    // placementSalary.textContent =
    //     formatPlacementPackage(student.package);


    // Append Details

    //placementDetails.appendChild(placementTag);

    placementDetails.appendChild(placementName);

    placementDetails.appendChild(placementCompany);

    placementDetails.appendChild(placementLocation);

   // placementDetails.appendChild(placementSalary);


    // Append Image and Details

    placementCard.appendChild(placementImage);

    placementCard.appendChild(placementDetails);


    return placementCard;

}



/* =====================================================
   4. RENDER PLACEMENT STUDENTS
===================================================== */

function renderPlacementStudents() {

    const placementGridElement =
        document.getElementById('placementGrid');


    if (!placementGridElement) {

        console.error(
            'Placement grid not found. Check #placementGrid in HTML.'
        );

        return;

    }


    // Find static Many More tile

    const placementMoreTile =
        placementGridElement.querySelector('.more-achievers');


    // Prevent duplicate student cards if rendering again

    placementGridElement
        .querySelectorAll('.achiever-card')
        .forEach(card => card.remove());


    // Create all 30 student cards

    placementStudents.forEach(student => {

        const placementCard = createPlacementCard(student);

        if (placementMoreTile) {

            placementGridElement.insertBefore(
                placementCard,
                placementMoreTile
            );

        } else {

            placementGridElement.appendChild(placementCard);

        }

    });


    // Initialize animations

    initializePlacementAnimations();

}



/* =====================================================
   5. SCROLL REVEAL ANIMATION
===================================================== */

function initializePlacementAnimations() {

    const placementCardElements =
        document.querySelectorAll('.achiever-card');


    // Accessibility fallback

    if (
        !('IntersectionObserver' in window) ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {

        placementCardElements.forEach(card => {

            card.classList.add('show');

        });

        return;

    }


    const placementScrollObserver =
        new IntersectionObserver(

            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add('show');

                        observerInstance.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );


    placementCardElements.forEach((card, index) => {

        card.style.transitionDelay =
            `${(index % 8) * 100}ms`;

        placementScrollObserver.observe(card);

    });

}



/* =====================================================
   6. INITIALIZE PLACEMENT SECTION
===================================================== */

function initializePlacementSection() {

    renderPlacementStudents();

}


// Run after HTML is loaded

if (document.readyState === 'loading') {

    document.addEventListener(
        'DOMContentLoaded',
        initializePlacementSection,
        { once: true }
    );

} else {

    initializePlacementSection();

}
