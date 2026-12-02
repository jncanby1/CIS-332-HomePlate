// ========================================
// DOM Helpers and HTML Security
// ========================================

const $ = s => document.querySelector(s);

const esc = x => String(x ?? '').replace(
    /[&<>"']/g,
    c => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c])
);


// ========================================
// Load Saved Favorites
// ========================================

let favorites = {};

try {
    favorites = JSON.parse(
        localStorage.getItem('homeplate-favorites-v2') || '{}'
    ) || {};
} catch {}

let online = [];
let current = [];


// ========================================
// Select Page Elements
// ========================================

const grid = $('#recipe-grid');
const saved = $('#favorites-grid');
const random = $('#random-result');


// ========================================
// Generate Recipe Cards
// ========================================

function card(r) {
    return `
        <article class="recipe-card">
            <div class="recipe-body">

                <span class="eyebrow">
                    ${esc(r.category)} · ${esc(r.time)}
                </span>

                <h3>${esc(r.title)}</h3>

                ${r.restaurant ? `
                    <p class="pill">
                        Inspired by ${esc(r.restaurant)}
                    </p>
                ` : ''}

                <p>
                    ${esc(
                        r.restaurant
                            ? r.description.replace(
                                /^An unofficial homemade take on a (.+) menu favorite\.$/,
                                'Enjoy a $1 menu favorite at home.'
                            )
                            : r.description
                    )}
                </p>

                <span class="pill">
                    ${esc(r.level)}
                </span>

                <p>
                    ${r.servings
                        ? 'Servings: ' + esc(r.servings)
                        : ''}
                </p>

                <button
                    type="button"
                    class="button"
                    data-save="${esc(r.id)}"
                    aria-pressed="${!!favorites[r.id]}"
                >
                    ${favorites[r.id]
                        ? '♥ Saved'
                        : '♡ Save recipe'}
                </button>

                <details style="margin-top:1rem">

                    <summary>
                        Ingredients and instructions
                    </summary>

                    <ul>
                        ${r.ingredients.map(x => `
                            <li>${esc(x)}</li>
                        `).join('')}
                    </ul>

                    <p style="white-space:pre-line">${esc(r.instructions)}</p>

                    ${r.source
                        ? '<p>Recipe source: TheMealDB</p>'
                        : ''}

                </details>

            </div>
        </article>
    `;
}


// ========================================
// Search and Filter Recipes
// ========================================

function render() {
    if (!grid) return;

    const brand = $('#restaurant-filter')?.value || 'All';

    const term = ($('#search')?.value || '')
        .trim()
        .toLowerCase();

    const cat = $('#category')?.value || 'All';
    const level = $('#difficulty')?.value || 'All';
    const max = Number($('#max-time')?.value || 0);

    current = [...RECIPES, ...online].filter(r =>

        // Restaurant filter
        (brand === 'All' || r.restaurant === brand) &&

        // Meal category filter
        (cat === 'All' || r.category === cat) &&

        // Difficulty filter
        (level === 'All' || r.level === level) &&

        // Maximum cooking time filter
        (!max || (
            Number.isFinite(parseInt(r.time)) &&
            parseInt(r.time) <= max
        )) &&

        // Recipe name, description, restaurant and ingredient search
        [
            r.title,
            r.description,
            r.restaurant || '',
            ...r.ingredients
        ]
            .join(' ')
            .toLowerCase()
            .includes(term)
    );

    grid.innerHTML = current.map(card).join('') ||
        '<p>No matching recipes.</p>';
}


// ========================================
// Display Saved Recipes
// ========================================

function renderSaved() {
    if (saved) {
        saved.innerHTML = Object.values(favorites)
            .map(card)
            .join('') ||
            '<p>No saved recipes yet. Browse recipes to add some!</p>';
    }
}


// ========================================
// Favorites Navigation Link
// ========================================

const nav = $('.nav-links');

if (nav && !nav.querySelector('[data-favorites]')) {

    const a = document.createElement('a');

    a.href = new URL(location.href)
        .pathname.includes('/pages/')
        ? 'favorites.html'
        : 'pages/favorites.html';

    a.textContent = 'Favorites';
    a.dataset.favorites = 'true';

    nav.append(a);
}


// ========================================
// Browse Recipes Page
// ========================================

if (grid) {

    const filters = $('.filters');

    // Add difficulty and cooking time filters
    filters?.insertAdjacentHTML('beforeend', `

        <select id="difficulty" aria-label="Difficulty">
            <option>All</option>
            <option>Easy</option>
            <option>Medium</option>
        </select>

        <select id="max-time" aria-label="Maximum cooking time">
            <option value="0">Any time</option>
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="45">45 minutes</option>
        </select>

        <button
            class="button"
            id="online-search"
            type="button"
        >
            Search online recipes
        </button>

        <p id="api-status" role="status"></p>
    `);


    // Create restaurant filter
    if (filters) {

        const select = document.createElement('select');

        select.id = 'restaurant-filter';
        select.setAttribute('aria-label', 'Restaurant');

        select.add(new Option('All restaurants', 'All'));

        [...new Set(
            RECIPES.map(r => r.restaurant).filter(Boolean)
        )]
            .sort()
            .forEach(name => {
                select.add(new Option(name, name));
            });

        filters.append(select);
    }


    // Update page introduction
    const intro = $('.intro');

    if (intro) {
        intro.textContent =
            'Search by recipe name or ingredient, filter by meal type, or explore online recipes.';
    }


    // Listen for search and filter changes
    [
        'search',
        'category',
        'difficulty',
        'max-time',
        'restaurant-filter'
    ].forEach(id => {

        $('#' + id)?.addEventListener(
            id === 'search' ? 'input' : 'change',
            render
        );

    });


    // ========================================
    // TheMealDB API Integration
    // ========================================

    $('#online-search')?.addEventListener('click', async () => {

        const status = $('#api-status');
        const term = $('#search').value.trim();

        // Make sure the user entered a recipe name
        if (!term) {
            status.textContent = 'Enter a meal name first.';
            return;
        }

        status.textContent = 'Searching TheMealDB…';

        try {

            // Send request to TheMealDB API
            const res = await fetch(
                'https://www.themealdb.com/api/json/v1/1/search.php?s=' +
                encodeURIComponent(term)
            );

            if (!res.ok) {
                throw Error();
            }

            // Convert API response to JSON
            const data = await res.json();

            // Convert online recipes into HomePlate recipe objects
            online = (data.meals || []).map(m => ({

                id: 'api-' + m.idMeal,

                title: m.strMeal,

                category: m.strCategory === 'Dessert'
                    ? 'Dessert'
                    : m.strCategory === 'Breakfast'
                        ? 'Breakfast'
                        : 'Dinner',

                time: 'Not provided',

                level: 'Not provided',

                description: m.strCategory || 'Online recipe',

                ingredients: Array.from(
                    { length: 20 },
                    (_, i) => i + 1
                )
                    .filter(i => m['strIngredient' + i]?.trim())
                    .map(i =>
                        `${m['strMeasure' + i] || ''} ${m['strIngredient' + i]}`
                            .trim()
                    ),

                instructions: m.strInstructions ||
                    'Instructions unavailable',

                source: true

            }));

            // Display search results
            status.textContent =
                `${online.length} online results. Local filters still apply.`;

            render();

        } catch {

            // Local recipe fallback
            online = [];

            render();

            status.textContent =
                'Online search unavailable. Local recipes are still available.';
        }

    });

    // Display initial recipes
    render();
}


// ========================================
// Surprise Me - Random Recipe Generator
// ========================================

let picked = null;

function choose() {

    picked = RECIPES[
        Math.floor(Math.random() * RECIPES.length)
    ];

    random.innerHTML = card(picked);
}

if (random) {

    $('#random-button')?.addEventListener('click', choose);

    // Display a random recipe when the page loads
    choose();

    const intro = $('.intro');

    if (intro) {
        intro.textContent =
            'Discover a complete random recipe from our collection.';
    }
}


// ========================================
// Favorites and LocalStorage
// ========================================

renderSaved();

document.addEventListener('click', e => {

    const b = e.target.closest('[data-save]');

    if (!b) return;

    const id = b.dataset.save;

    // Find recipe in the local, online or saved collection
    const r = [
        ...RECIPES,
        ...online,
        ...Object.values(favorites)
    ].find(x => x.id === id);

    if (!r) return;


    // Add or remove recipe from favorites
    if (favorites[id]) {
        delete favorites[id];
    } else {
        favorites[id] = r;
    }


    // Save favorites in browser storage
    try {

        localStorage.setItem(
            'homeplate-favorites-v2',
            JSON.stringify(favorites)
        );

    } catch {

        alert(
            'Browser storage is unavailable. Favorites will last only for this visit.'
        );
    }


    // Update the Favorites page or save buttons
    if (saved) {

        renderSaved();

    } else {

        document.querySelectorAll('[data-save]').forEach(btn => {

            if (btn.dataset.save === id) {

                btn.textContent = favorites[id]
                    ? '♥ Saved'
                    : '♡ Save recipe';

                btn.setAttribute(
                    'aria-pressed',
                    String(!!favorites[id])
                );
            }

        });
    }

});


// ========================================
// Restaurant-Inspired Recipes
// ========================================

const restaurant = $('#restaurant-dish');

if (restaurant) {

    // Collect recipes associated with restaurants
    const collection = RECIPES.filter(r => r.restaurant);

    restaurant.replaceChildren(
        new Option('All restaurants', 'All')
    );


    // Populate restaurant dropdown
    [...new Set(collection.map(r => r.restaurant))]
        .sort()
        .forEach(name => {
            restaurant.add(new Option(name, name));
        });


    // Display recipes matching selected restaurant
    const update = () => {

        const result = $('#restaurant-result');

        if (result) {

            result.innerHTML = collection
                .filter(r =>
                    restaurant.value === 'All' ||
                    r.restaurant === restaurant.value
                )
                .map(card)
                .join('');
        }
    };


    // Listen for restaurant selection changes
    restaurant.addEventListener('change', update);

    // Display all restaurant recipes initially
    update();
}


// ========================================
// Restaurant Disclaimer
// ========================================

const footer = document.querySelector('.footer-inner') ||
    document.querySelector('footer');

if (
    footer &&
    !footer.querySelector('[data-restaurant-disclaimer]')
) {

    const note = document.createElement('small');

    note.dataset.restaurantDisclaimer = 'true';

    note.textContent =
        'Restaurant-inspired recipes are independently created and are not affiliated with or endorsed by the restaurants.';

    footer.append(note);
}
