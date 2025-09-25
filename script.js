document.addEventListener('DOMContentLoaded', () => {
    const startPage = document.getElementById('start-page');
    const mainPage = document.getElementById('main-page');
    const detailPage = document.getElementById('detail-page');
    const startButton = document.getElementById('startButton');
    const backButton = document.getElementById('backButton');
    const searchInput = document.getElementById('searchInput');
    const sortSelect = document.getElementById('sortSelect');
    const cityCardsContainer = document.getElementById('city-cards');
    
    // Detail Page elements
    const detailTitle = document.getElementById('detail-title');
    const detailPopulation = document.getElementById('detail-population');
    const detailGreenSpace = document.getElementById('detail-greenSpace');
    const detailCrimeRate = document.getElementById('detail-crimeRate');
    const detailSchools = document.getElementById('detail-schools');
    const detailShops = document.getElementById('detail-shops');
    const detailDescription = document.getElementById('detail-description');
    const detailMapImage = document.getElementById('detail-map-image');
    const detailHospitals = document.getElementById('detail-hospitals');
    const detailFamousPlaces = document.getElementById('detail-famous-places');
    const famousPlaceImage = document.getElementById('famous-place-image');

    // Master data array for all locations
    const locations = [
        {
            title: 'Central Park, New York',
            population: 130000,
            greenSpace: 82,
            crimeRate: 'low',
            schools: 'Many',
            shops: 'Many',
            description: 'This iconic area is known for its massive urban park and recreational landscape, serving as a major city center. It has a high concentration of schools and a low crime rate.',
            hospitals: 'NYU Langone Medical Center, Mount Sinai, NewYork-Presbyterian Hospital.',
            famousPlaces: 'Central Park, Metropolitan Museum of Art, Lincoln Center for the Performing Arts.',
            famousPlaceImage: 'f1.png',
            mapImage: 'https://placehold.co/600x400/3b82f6/ffffff?text=Map+of+Central+Park'
        },
        {
            title: 'Shibuya, Tokyo',
            population: 500000,
            greenSpace: 15,
            crimeRate: 'very-low',
            schools: 'Many',
            shops: 'Very Many',
            description: 'A bustling commercial and entertainment hub with incredibly high population density and limited green space. It is renowned for its safety and abundance of shops.',
            hospitals: 'Jikei University Hospital, Tokyo Metropolitan Hiroo Hospital.',
            famousPlaces: 'Shibuya Crossing, Hachiko Statue, Meiji Jingu Shrine.',
            famousPlaceImage: 'f2.png',
            mapImage: 'https://placehold.co/600x400/93c5fd/ffffff?text=Map+of+Shibuya'
        },
        {
            title: 'South Bank, London',
            population: 130000,
            greenSpace: 40,
            crimeRate: 'moderate',
            schools: 'Several',
            shops: 'Many',
            description: 'A cultural and residential quarter along the River Thames with a vibrant arts scene and nightlife. It has a moderate crime rate and a good number of shops.',
            hospitals: 'St Thomas’ Hospital, King’s College Hospital.',
            famousPlaces: 'London Eye, Southbank Centre, Borough Market.',
            famousPlaceImage: 'f3.png',
            mapImage: 'https://placehold.co/600x400/a5b4fc/ffffff?text=Map+of+South+Bank'
        },
        {
            title: 'Jubilee Hills, Hyderabad',
            population: 800000,
            greenSpace: 30,
            crimeRate: 'low',
            schools: 'Many',
            shops: 'Many',
            description: 'An affluent residential area known for its film industry, upscale restaurants, and lush greenery. It has a good balance of urban amenities and green spaces, with a low crime rate.',
            hospitals: 'Apollo Hospitals, Image Hospitals, L V Prasad Eye Institute.',
            famousPlaces: 'Kasu Brahmananda Reddy National Park, Durgam Cheruvu Lake.',
            famousPlaceImage: 'f4.png',
            mapImage: 'https://placehold.co/600x400/fdba74/ffffff?text=Map+of+Jubilee+Hills'
        },
        {
            title: 'Banjara Hills, Hyderabad',
            population: 750000,
            greenSpace: 25,
            crimeRate: 'low',
            schools: 'Many',
            shops: 'Many',
            description: 'A prime commercial and residential hub. This area is characterized by its high-end boutiques, restaurants, and a well-developed infrastructure. It is considered a very safe place with many educational institutions.',
            hospitals: 'Yashoda Hospitals, Care Hospitals, Basavatarakam Cancer Hospital.',
            famousPlaces: 'Salar Jung Museum, Lumbini Park, Qutb Shahi Tombs.',
            famousPlaceImage: 'f5.png',
            mapImage: 'https://placehold.co/600x400/c4b5fd/ffffff?text=Map+of+Banjara+Hills'
        },
        {
            title: 'HITEC City, Hyderabad',
            population: 1000000,
            greenSpace: 10,
            crimeRate: 'moderate',
            schools: 'Some',
            shops: 'Many',
            description: 'A major technology township and a financial hub. It is the center of the information technology industry in Hyderabad, with a very high population density and a large number of offices and shops.',
            hospitals: 'Sunshine Hospitals, AIG Hospitals, MaxCure Hospitals.',
            famousPlaces: 'Cyber Towers, Shilparamam Arts & Crafts Village.',
            famousPlaceImage: 'f6.png',
            mapImage: 'https://placehold.co/600x400/6ee7b7/ffffff?text=Map+of+HITEC+City'
        },
        {
            title: 'Aoyama, Tokyo',
            population: 80000,
            greenSpace: 20,
            crimeRate: 'very-low',
            schools: 'Many',
            shops: 'Many',
            description: 'A very fashionable and exclusive district known for its elegant boutiques, cafes, and restaurants. It offers a more relaxed atmosphere compared to Shibuya and is considered very safe with a good number of shops.',
            hospitals: 'Aoyama Hospital, Tokyo Adventist Hospital.',
            famousPlaces: 'Aoyama Cemetery, Nezu Museum, Meiji Memorial Picture Gallery.',
            famousPlaceImage: 'f7.png',
            mapImage: 'https://placehold.co/600x400/fde047/ffffff?text=Map+of+Aoyama'
        },
        {
            title: 'Montmartre, Paris',
            population: 30000,
            greenSpace: 5,
            crimeRate: 'moderate',
            schools: 'Some',
            shops: 'Many',
            description: 'A historic district located on a large hill, known for its artistic history and bustling cafes. It is a major tourist destination with a vibrant nightlife and a moderate crime rate.',
            hospitals: 'Hôpital Bichat-Claude-Bernard, Groupe Hospitalier Saint-Joseph.',
            famousPlaces: 'Sacré-Cœur Basilica, Place du Tertre, Moulin Rouge.',
            famousPlaceImage: 'f8.png',
            mapImage: 'https://placehold.co/600x400/fca5a5/ffffff?text=Map+of+Montmartre'
        },
        {
            title: 'Koramangala, Bangalore',
            population: 150000,
            greenSpace: 25,
            crimeRate: 'low',
            schools: 'Many',
            shops: 'Very Many',
            description: 'A major residential and commercial hub known for its tech startups, cafes, and nightlife. It is a popular residential choice for young professionals and is considered a safe area with excellent amenities.',
            hospitals: 'St. John\'s Medical College and Hospital, BGS Global Hospitals.',
            famousPlaces: 'Forum Mall, Christ University, Koramangala Indoor Stadium.',
            famousPlaceImage: 'f9.png',
            mapImage: 'https://placehold.co/600x400/bfdbfe/ffffff?text=Map+of+Koramangala'
        },
        {
            title: 'Rome, Italy',
            population: 2800000,
            greenSpace: 35,
            crimeRate: 'moderate',
            schools: 'Many',
            shops: 'Many',
            description: 'The capital city of Italy, known for its vast history, ancient architecture, and vibrant culture. It has a high population density but also significant green spaces within the city limits.',
            hospitals: 'Policlinico Umberto I, Ospedale San Camillo.',
            famousPlaces: 'Colosseum, Roman Forum, Trevi Fountain.',
            famousPlaceImage: 'f7.png',
            mapImage: 'https://placehold.co/600x400/c7d2fe/ffffff?text=Map+of+Rome'
        },
        {
            title: 'Berlin, Germany',
            population: 3700000,
            greenSpace: 45,
            crimeRate: 'moderate',
            schools: 'Many',
            shops: 'Many',
            description: 'A major European city with a rich history and a thriving arts and culture scene. Known for its numerous parks, lakes, and forests, offering a great balance of urban and natural environments.',
            hospitals: 'Charité, Vivantes Klinikum Neukölln.',
            famousPlaces: 'Brandenburg Gate, Reichstag Building, East Side Gallery.',
            famousPlaceImage: 'f8.png',
            mapImage: 'https://placehold.co/600x400/a78bfa/ffffff?text=Map+of+Berlin'
        },
        {
            title: 'Buenos Aires, Argentina',
            population: 3000000,
            greenSpace: 20,
            crimeRate: 'high',
            schools: 'Many',
            shops: 'Many',
            description: 'The bustling capital of Argentina, famous for its tango, passionate culture, and beautiful European-style architecture. While it has a high population, it offers a diverse and energetic atmosphere.',
            hospitals: 'Hospital General de Agudos, Hospital Italiano.',
            famousPlaces: 'Plaza de Mayo, Caminito, La Boca.',
            famousPlaceImage: 'f9.png',
            mapImage: 'https://placehold.co/600x400/7c3aed/ffffff?text=Map+of+Buenos+Aires'
        }
    ];

    // Renders the cards based on a given array of data
    function renderCards(data) {
        cityCardsContainer.innerHTML = ''; // Clear container
        if (data.length === 0) {
            cityCardsContainer.innerHTML = '<p class="text-center text-gray-500 col-span-full">No locations found. Try a different search.</p>';
            return;
        }
        data.forEach(location => {
            const card = document.createElement('div');
            card.className = 'bg-gray-50 p-6 rounded-2xl shadow-md card transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg cursor-pointer';

            card.innerHTML = `
                <div class="flex items-center mb-4">
                    <svg class="w-6 h-6 text-blue-500 mr-2" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                    <h2 class="text-xl font-semibold text-gray-800">${location.title}</h2>
                </div>
                <div class="space-y-2 text-gray-600">
                    <p class="flex items-center"><span class="icon bg-red-500 mr-2">P</span>Population: ${location.population.toLocaleString()}</p>
                    <p class="flex items-center"><span class="icon bg-green-500 mr-2">G</span>Green Space: ${location.greenSpace}%</p>
                    <p class="flex items-center"><span class="icon bg-purple-500 mr-2">C</span>Crime Rate: ${location.crimeRate}</p>
                    <p class="flex items-center"><span class="icon bg-blue-500 mr-2">S</span>Schools: ${location.schools}</p>
                    <p class="flex items-center"><span class="icon bg-yellow-500 mr-2">T</span>Shops: ${location.shops}</p>
                </div>
                <hr class="my-4 border-gray-200">
                <p class="text-sm text-gray-500 italic">${location.description}</p>
            `;

            // Add click listener to the newly created card
            card.addEventListener('click', () => {
                detailTitle.textContent = location.title;
                detailPopulation.textContent = `Population: ${location.population.toLocaleString()}`;
                detailGreenSpace.textContent = `${location.greenSpace}%`;
                detailCrimeRate.textContent = location.crimeRate;
                detailSchools.textContent = location.schools;
                detailShops.textContent = location.shops;
                detailDescription.textContent = location.description;
                detailHospitals.textContent = location.hospitals;
                detailFamousPlaces.textContent = location.famousPlaces;
                
                // Set the dynamic image URLs for the detail page
                famousPlaceImage.src = location.famousPlaceImage;
                detailMapImage.src = location.mapImage;

                mainPage.classList.add('hidden');
                detailPage.classList.remove('hidden');
            });
            cityCardsContainer.appendChild(card);
        });
    }

    // --- Navigation Logic ---
    startButton.addEventListener('click', () => {
        startPage.classList.add('hidden');
        mainPage.classList.remove('hidden');
    });

    backButton.addEventListener('click', () => {
        detailPage.classList.add('hidden');
        mainPage.classList.remove('hidden');
    });

    // --- Sort Logic ---
    sortSelect.addEventListener('change', (e) => {
        const sortBy = e.target.value;
        let sortedData = [...locations]; // Create a copy to sort

        if (sortBy === 'population' || sortBy === 'greenSpace') {
            sortedData.sort((a, b) => a[sortBy] - b[sortBy]);
        } else if (sortBy === 'crimeRate') {
            const crimeRateOrder = {'very-low': 1, 'low': 2, 'moderate': 3, 'high': 4};
            sortedData.sort((a, b) => crimeRateOrder[a.crimeRate] - crimeRateOrder[b.crimeRate]);
        } else {
            // Default to original order by recreating the data array.
            sortedData = [...locations];
        }
        renderCards(sortedData);
    });

    // --- Search Logic ---
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredData = locations.filter(location =>
            location.title.toLowerCase().includes(searchTerm)
        );
        renderCards(filteredData);
    });

    // Initial render of cards on load
    renderCards(locations);
});
