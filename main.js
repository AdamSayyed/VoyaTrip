console.log('Tripstart Traveler Intake Form initialized.');

const app = {
    state: {
        step: 0,
        totalSteps: 21,
        data: {},
        skipChildren: true,
        sectionScreens: [9, 15, 17],
        titles: [
            'Your travel personality quiz',
            'How you recharge',
            'Your kind of Friday',
            'Your dealbreakers',
            'Surprise tolerance',
            'Dietary & physical',
            'Dream weekend',
            'Budget range',
            'Home base & wishlist',
            'Logistics & travel style',
            'Flight preference',
            'Trip length',
            'Travel dates',
            'Your location',
            'Passport & travel docs',
            'Vaccination status',
            'Who\'s on this trip',
            'Group type',
            'Kids on this trip',
            'The secret-keeping',
            'Secrecy level',
            'Disposable camera',
            'Money & perks',
            'Credit card points',
            'Airline preference',
            'Comfort & environment',
            'Weather preference',
            'Contact info',
            'Profile complete'
        ],
        subs: [
            'Takes about 8 minutes · no wrong answers',
            'Question 1 of 21',
            'Question 2 of 21',
            'Question 3 of 21',
            'Question 4 of 21',
            'Question 5 of 21',
            'Question 6 of 21',
            'Question 7 of 21',
            'Question 8 of 21',
            'Section 2 · Planning logistics',
            'Question 9 of 21',
            'Question 10 of 21',
            'Question 11 of 21',
            'Question 12 of 21',
            'Question 13 of 21',
            'Question 14 of 21',
            'Section 3 · Trip companions',
            'Question 15 of 21',
            'Question 16 of 21',
            'Section 4 · The fun part',
            'Question 17 of 21',
            'Question 18 of 21',
            'Section 5 · Budget & perks',
            'Question 19 of 21',
            'Question 20 of 21',
            'Section 6 · Comfort zone',
            'Question 21 of 21',
            'Almost done',
            'Thanks for completing the quiz'
        ]
    },

    elements: {
        header: null,
        progressFill: null,
        progressLabel: null,
        headerTitle: null,
        headerSub: null,
        content: null,
        nav: null,
        btnBack: null,
        btnNext: null
    },

    init() {
        this.cacheElements();
        this.renderHeader();
        this.initNav();
        this.goTo(0);
        console.log('App ready');
    },

    cacheElements() {
        this.elements.header = document.getElementById('mainHeader');
        this.elements.content = document.getElementById('contentWrapper');
        this.elements.nav = document.getElementById('mainNav');
        this.elements.btnBack = document.getElementById('btnBack');
        this.elements.btnNext = document.getElementById('btnNext');
    },

    renderHeader() {
        this.elements.header.innerHTML = `
            <div class="header-info">
                <h1 id="hTitle">Travel Quiz</h1>
                <p id="hSub">Personalized results</p>
            </div>
            <div class="header-progress">
                <span class="progress-label" id="pLabel">Start</span>
                <div class="progress-track">
                    <div class="progress-fill" id="pBar"></div>
                </div>
            </div>
        `;
        this.elements.progressFill = document.getElementById('pBar');
        this.elements.progressLabel = document.getElementById('pLabel');
        this.elements.headerTitle = document.getElementById('hTitle');
        this.elements.headerSub = document.getElementById('hSub');
    },

    getQuestionNumber(step) {
        const questionSteps = [1,2,3,4,5,6,7,8,10,11,12,13,14,15,17,18,20,21,24,25,26];
        const idx = questionSteps.indexOf(step);
        if (idx === -1) return null;
        return idx + 1;
    },

    updateHeader(n) {
        const { titles, subs } = this.state;
        this.elements.headerTitle.textContent = titles[n] || titles[0];
        this.elements.headerSub.textContent = subs[n] || subs[0];

        const finalStep = 28;
        const pct = n === 0 ? 0 : n >= finalStep ? 100 : Math.round((n / finalStep) * 100);
        this.elements.progressFill.style.width = pct + '%';

        const qNum = this.getQuestionNumber(n);
        if (n === 0) {
            this.elements.progressLabel.textContent = 'Start';
        } else if (n >= finalStep) {
            this.elements.progressLabel.textContent = 'Done';
        } else if (qNum) {
            this.elements.progressLabel.textContent = qNum + ' of 21';
        } else if (n === 27) {
            this.elements.progressLabel.textContent = 'Final step';
        } else {
            this.elements.progressLabel.textContent = '';
        }
    },

    goTo(n) {
        if (n === 18 && this.state.data.q_groupType !== 'family') {
            if (this.state.step < n) {
                n = 19;
            } else {
                n = 17;
            }
        }

        if (n === 28 && !this.validateContact()) return;
        if (n === 28) {
            this.submitSurvey();
        }
        this.state.step = n;
        this.updateHeader(n);
        this.renderScreen(n);
        this.updateNav(n);
    },

    validateContact() {
        const d = this.state.data;
        const required = ['firstName', 'lastName', 'email'];
        let valid = true;

        required.forEach(field => {
            const val = (d[field] || '').trim();
            const inputs = document.querySelectorAll('.text-input');
            inputs.forEach(input => {
                const handler = input.getAttribute('oninput') || '';
                if (handler.includes(field) && !val) {
                    input.classList.add('input-error');
                    input.style.animation = 'shake 0.4s ease';
                    setTimeout(() => { input.style.animation = ''; }, 400);
                    valid = false;
                } else if (handler.includes(field) && val) {
                    input.classList.remove('input-error');
                }
            });
        });

        if (!valid) {
            let errMsg = document.getElementById('contactError');
            if (!errMsg) {
                errMsg = document.createElement('p');
                errMsg.id = 'contactError';
                errMsg.className = 'error-msg';
                errMsg.textContent = 'Please fill in all required fields.';
                const group = document.querySelector('.input-group');
                if (group) group.appendChild(errMsg);
            }
        }

        return valid;
    },

    initNav() {
        this.elements.btnBack.onclick = () => {
            let prev = this.state.step - 1;
            if (prev === 18 && this.state.data.q_groupType !== 'family') {
                prev = 17;
            }
            this.goTo(prev);
        };
        this.elements.btnNext.onclick = () => this.goTo(this.state.step + 1);
    },

    updateNav(n) {
        const { nav, btnBack, btnNext } = this.elements;
        const sectionScreens = [9, 16, 19, 22, 25];
        const finalStep = 28;

        if (n === 0 || n === finalStep) {
            nav.style.display = 'none';
            return;
        }

        nav.style.display = 'flex';

        if (n === 1) btnBack.classList.add('invisible');
        else btnBack.classList.remove('invisible');

        if (n === 27) {
            btnNext.textContent = 'See my results →';
        } else if (sectionScreens.includes(n)) {
            btnNext.textContent = 'Let\'s go →';
        } else {
            btnNext.textContent = 'Continue';
        }
    },

    renderScreen(n) {
        const template = this.getTemplate(n);
        this.elements.content.innerHTML = template;
    },

    getTemplate(n) {
        switch(n) {
            case 0: return `
                <section class="screen active" style="text-align:center;">
                    <span class="badge">Travel personality quiz</span>
                    <h2>What kind of traveler<br><em>are you, really?</em></h2>
                    <p class="description">Answer honestly — no judgment. We use your responses to match you with experiences you'll actually love.</p>
                    <button class="btn-primary large" onclick="app.goTo(1)">Start the quiz →</button>
                </section>
            `;

            case 1: return this.createChoiceScreen(1, "How do you recharge after a stressful week?", "Pick the one that sounds most like you — be honest, not aspirational.", [
                { id: 'relax', label: 'Beach, do absolutely nothing', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><path d="M3 13s2-4 6-4 6 4 6 4" stroke="currentColor" stroke-width="1" stroke-linecap="round"/><circle cx="9" cy="6" r="2.5" stroke="currentColor" stroke-width="1"/></svg>' },
                { id: 'explore', label: 'Explore a new neighborhood', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><path d="M3 14V7l6-4.5L15 7v7" stroke="currentColor" stroke-width="1" stroke-linecap="round"/><rect x="6" y="10" width="3" height="4" rx=".5" stroke="currentColor" stroke-width="1"/></svg>' },
                { id: 'nature', label: 'Hike or get into nature', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><path d="M3 13l4-6 3 3 2.5-4 3 7" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
                { id: 'food', label: 'Good food and a long dinner', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><path d="M9 3a4 4 0 0 1 4 4c0 3-4 8-4 8S5 10 5 7a4 4 0 0 1 4-4z" stroke="currentColor" stroke-width="1"/><circle cx="9" cy="7" r="1.2" fill="currentColor"/></svg>' }
            ], 'q1');

            case 2: return this.createChoiceScreen(2, "Your ideal Friday night, honestly?", "No judgment — this one tells us a lot about your energy level.", [
                { id: 'quiet', label: 'Quiet dinner, home by 10' },
                { id: 'rooftop', label: 'Rooftop bar with good music' },
                { id: 'new_spot', label: 'Trying a restaurant I\'ve been eyeing' },
                { id: 'late', label: 'Out until 2am, minimum' }
            ], 'q2');

            case 3: return this.createChoiceScreen(3, "Pick your travel dealbreaker.", "The thing that would genuinely ruin a trip for you.", [
                { id: 'bad_food', label: 'Bad food or poor options' },
                { id: 'crowds', label: 'Too many tourists and crowds' },
                { id: 'slow', label: 'Nothing to do / too slow' },
                { id: 'no_down', label: 'No downtime, too packed' },
                { id: 'weather', label: 'Cold or bad weather' },
                { id: 'hotel', label: 'Uncomfortable or cheap hotel' }
            ], 'q3');

            case 4: return this.createChoiceScreen(4, "How do you feel about surprises?", "Be honest — some people say they love surprises but secretly hate not being in control.", [
                { id: 'love', label: 'Love them — the more unexpected the better' },
                { id: 'trust', label: 'Like them if I trust the planner' },
                { id: 'hint', label: 'Fine, but I need a hint' },
                { id: 'know', label: 'Honestly, I prefer to know' }
            ], 'q4');

            case 5: return this.createMultiSelectScreen(5, "Any dietary needs or physical limitations?", "Select everything that applies — we use this to filter activities and restaurants.", [
                'Vegetarian', 'Vegan', 'Gluten-free', 'Halal', 'Kosher', 'Nut allergy', 'Mobility needs', 'Fear of heights', 'None of these'
            ], 'q5');

            case 6: return this.createChoiceScreen(6, "Which of these sounds like the perfect weekend?", "Pick the one that makes you actually excited — not what sounds good on paper.", [
                { id: 'chill', label: 'Pool, spa, and a great dinner', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><path d="M3 12s2-3 6-3 6 3 6 3" stroke="currentColor" stroke-width="1" stroke-linecap="round"/><path d="M2 14h14" stroke="currentColor" stroke-width="1" stroke-linecap="round"/><circle cx="9" cy="5" r="2" stroke="currentColor" stroke-width="1"/></svg>' },
                { id: 'culture', label: 'Farmers market, museums, local spots', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><path d="M9 3L15 9l-6 6-6-6z" stroke="currentColor" stroke-width="1"/></svg>' },
                { id: 'active', label: 'Hiking, kayaking, something active', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><path d="M3 13l4-6 3 3 2.5-4L16 13" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
                { id: 'party', label: 'Concerts, nightlife, new people', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1"/><path d="M6 9h6M9 6v6" stroke="currentColor" stroke-width="1" stroke-linecap="round"/></svg>' }
            ], 'q6');

            case 7: return this.createChoiceScreen(7, "What's your comfortable travel budget for a weekend trip?", "All-in: flights, hotel, food, and activities. Be real — this is just for matching purposes.", [
                { id: 'u400', label: 'Under $400' },
                { id: 'u700', label: '$400–700' },
                { id: 'u1100', label: '$700–1,100' },
                { id: 'u1800', label: '$1,100–1,800' },
                { id: 'u3000', label: '$1,800–3,000' },
                { id: 'any', label: 'Whatever it takes' }
            ], 'q7', 'triple');

            case 8: return this.createInputScreen(8, "Last personality question — where are you based, and is there anywhere you've been dying to go?", "We use your home city to find the best routes. Dream destinations help us understand what excites you.", [
                { id: 'home', placeholder: 'Your home city (e.g. Baltimore, MD)' },
                { id: 'dream', placeholder: 'Dream destination or two (e.g. New Orleans, Lisbon...)' },
                { id: 'loved', placeholder: 'Anywhere you\'ve already been and loved?' }
            ]);

            case 9: return this.createSectionScreen(
                'Section 2',
                'Logistics & travel style',
                'Now let\'s get into the practical stuff — flights, dates, and how you like to travel. This helps us plan routes that actually work for you.',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 14h14M4 10l5-7 5 7" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="3" y="4" width="12" height="10" rx="1" stroke="currentColor" stroke-width="1"/><path d="M3 7h12" stroke="currentColor" stroke-width="1"/></svg>',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1"/><path d="M9 5v4l2.5 1.5" stroke="currentColor" stroke-width="1" stroke-linecap="round"/></svg>'
            );

            case 10: return this.createComboScreen('q_flight', "How do you feel about flying?", "We use this to find routes that actually work for you — not just the cheapest option.", [
                { id: 'direct_only', label: 'Direct only, always' },
                { id: 'one_layover', label: '1 layover is fine' },
                { id: 'layovers_ok', label: 'Layovers are nice breaks' },
                { id: 'cheapest', label: 'Whatever gets me there cheapest' }
            ], { id: 'q_flightMaxHours', placeholder: 'Max hours you\'re comfortable flying without a break? e.g. "6 hours"' });

            case 11: return this.createChoiceScreen(11, "How long is this trip?", "Or if dates aren't set yet, how many days are you thinking?", [
                { id: 'weekend', label: 'Weekend (2–3 days)' },
                { id: 'short', label: 'Short trip (4–5 days)' },
                { id: 'week', label: 'Full week (6–8 days)' },
                { id: 'extended', label: 'Extended (9+ days)' },
                { id: 'unsure', label: 'Not sure yet' }
            ], 'q_tripLength');

            case 12: return this.createComboScreen('q_dates', "Do you have travel dates locked in, or do you need help coordinating?", "If you're traveling with a group, we can help figure out when everyone's free.", [
                { id: 'set', label: 'Yes — dates are set' },
                { id: 'flexible', label: 'Flexible within a window' },
                { id: 'group_help', label: 'Need help coordinating group' },
                { id: 'no_idea', label: 'No idea yet' }
            ], { id: 'q_dateWindow', placeholder: 'If set or flexible, what\'s the window? e.g. "June 14–20" or "sometime in August"' });

            case 13: return this.createLocationScreen();

            case 14: return this.createComboScreen('q_passport', "Do you have a valid passport? And are there any countries or regions you can't travel to?", "This keeps us from planning a trip you can't actually take.", [
                { id: 'valid_6mo', label: 'Yes, passport valid 6+ months' },
                { id: 'expires_soon', label: 'Passport expires soon' },
                { id: 'us_only', label: 'US travel only (no passport)' },
                { id: 'visa_restrictions', label: 'I have visa restrictions' }
            ], { id: 'q_countryRestrictions', placeholder: 'Any specific countries or regions that are off-limits for you?' });

            case 15: return this.createChoiceScreen(15, "Are your routine vaccinations up to date? Any you've had for travel specifically?", "Some destinations have entry requirements — we'll factor this in when planning.", [
                { id: 'up_to_date', label: 'All up to date' },
                { id: 'not_sure', label: 'Not sure' },
                { id: 'no_requirements', label: 'Prefer destinations with no requirements' }
            ], 'q_vaccinations');

            case 16: return this.createSectionScreen(
                'Section 3',
                'Who\'s on this trip?',
                'This shapes everything — pace, accommodations, activities, energy level. Tell us about your travel crew.',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="6" r="3" stroke="currentColor" stroke-width="1"/><path d="M3 15c0-3 3-5 6-5s6 2 6 5" stroke="currentColor" stroke-width="1" stroke-linecap="round"/></svg>',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 3v12M3 9h12" stroke="currentColor" stroke-width="1" stroke-linecap="round"/></svg>',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 14l3-4 2 2 3-4 3 6" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/></svg>'
            );

            case 17: return this.createChoiceScreen(17, "Who is this trip for?", "This shapes everything — pace, accommodations, activities, energy level.", [
                { id: 'solo', label: 'Solo trip (just me)' },
                { id: 'couple', label: 'Couple / romantic' },
                { id: 'girls', label: 'Girls trip' },
                { id: 'friends', label: 'Friend group (mixed)' },
                { id: 'family', label: 'Family trip' },
                { id: 'work', label: 'Work / team trip' },
                { id: 'other', label: 'Other' }
            ], 'q_groupType');

            case 18: return this.createInputScreen(18, "How many kids are coming, and what are their ages?", "Ages matter a lot — a trip with toddlers looks very different from one with teenagers.", [
                { id: 'q_children', placeholder: 'e.g. "2 kids, ages 4 and 9" or "1 teenager, 16"' }
            ]);

            case 19: return this.createSectionScreen(
                'Section 4',
                'The secret-keeping',
                'We can customize who knows what. Some people want total mystery. Others need a hint to pack right.',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="4" y="8" width="10" height="7" rx="1" stroke="currentColor" stroke-width="1"/><path d="M6 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" stroke-width="1"/></svg>',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1"/><path d="M9 7v2M9 11h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 9s3-5 7-5 7 5 7 5-3 5-7 5-7-5-7-5z" stroke="currentColor" stroke-width="1"/><circle cx="9" cy="9" r="2" stroke="currentColor" stroke-width="1"/></svg>'
            );

            case 20: return this.createComboScreen('q_secrecy', "How good are you — and your group — at keeping a secret?", "We can customize who knows what. Some people want total mystery. Others need a hint to pack right.", [
                { id: 'total_surprise', label: 'Total surprise — nobody knows anything' },
                { id: 'i_know', label: 'I know, everyone else is surprised' },
                { id: 'some_know', label: 'Some people get more info than others' },
                { id: 'all_know', label: 'Everyone knows the destination, surprise is the details' }
            ], { id: 'q_secrecyNotes', placeholder: 'If some members need more info, who and what should they know? (optional)' });

            case 21: return this.createChoiceScreen(21, "Would you like a disposable camera included in your trip package?", "We'll mail it ahead of time so you have it for the reveal moment. The roll gets developed and sent back to you after the trip.", [
                { id: 'yes', label: 'Yes — love that idea' },
                { id: 'no', label: 'No thanks' },
                { id: 'cost', label: 'What does that cost?' }
            ], 'q_camera');

            case 22: return this.createSectionScreen(
                'Section 5',
                'Money & perks',
                'Let\'s see if we can stretch your budget with points, preferred airlines, and smart booking. You stay in full control.',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="5" width="14" height="9" rx="1" stroke="currentColor" stroke-width="1"/><path d="M2 8h14" stroke="currentColor" stroke-width="1"/></svg>',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2l2 4h4l-3 3 1 4-4-2-4 2 1-4-3-3h4z" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/></svg>',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1"/><path d="M7 8c0-1 1-2 2-2s2 1 2 2-1 1.5-2 2M9 13h.01" stroke="currentColor" stroke-width="1" stroke-linecap="round"/></svg>'
            );

            case 23: return this.createComboScreen('q_points', "Do you have travel points or miles we could use to stretch your budget further?", "You'd stay in full control — we'd just let you know which bookings you could cover with points. We never access your accounts directly.", [
                { id: 'yes_share', label: 'Yes — happy to share what I have' },
                { id: 'have_no_use', label: 'I have points but prefer not to use them' },
                { id: 'no_points', label: 'No points / miles' },
                { id: 'not_comfortable', label: 'Not comfortable sharing that info' }
            ], { id: 'q_pointsDetails', placeholder: 'Which cards or programs? e.g. "Chase Sapphire, ~80k points" (totally optional)' });

            case 24: return this.createAirlineScreen();

            case 25: return this.createSectionScreen(
                'Section 6',
                'Comfort & environment',
                'Last section — what kind of weather and setting makes you feel most alive? This helps us pick the right place at the right time.',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="8" r="3" stroke="currentColor" stroke-width="1"/><path d="M9 2v1M9 13v1M3 8h1M14 8h1M4.5 4.5l.7.7M12.8 4.5l-.7.7M4.5 11.5l.7-.7M12.8 11.5l-.7-.7" stroke="currentColor" stroke-width="1" stroke-linecap="round"/></svg>',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 12c0-3 3-6 6-6s6 3 6 6" stroke="currentColor" stroke-width="1" stroke-linecap="round"/><path d="M2 14h14" stroke="currentColor" stroke-width="1" stroke-linecap="round"/></svg>',
                '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M5 12a4 4 0 1 1 8 0M4 15h10" stroke="currentColor" stroke-width="1" stroke-linecap="round"/></svg>'
            );

            case 26: return this.createChoiceScreen(26, "What's your weather comfort zone — and do you already have a season in mind?", "Some people want guaranteed sun. Others are fine with a cozy rainy weekend. Both are valid.", [
                { id: 'warm_sunny', label: 'Warm and sunny, non-negotiable' },
                { id: 'cool_crisp', label: 'Cool and crisp is fine' },
                { id: 'all_seasons', label: 'I love all seasons' },
                { id: 'no_cold', label: 'No cold weather, ever' },
                { id: 'packed_already', label: 'I already have clothes packed for a specific season' }
            ], 'q_weather');

            case 27: return this.createContactScreen();
            case 28: return this.buildResultsScreen();
            default: return '';
        }
    },

    createLocationScreen() {
        const val = this.state.data['q_homeZip'] || '';
        return `
            <section class="screen active" style="overflow: visible;">
                <h2>Where are you based?</h2>
                <p class="description">We'll use this to find flights, drive distances, and nearby airports — nothing else.</p>
                <div class="input-group" style="position:relative;">
                    <input type="text" class="text-input" id="locInput"
                           placeholder="Home city or zip code"
                           value="${val}"
                           autocomplete="off"
                           oninput="app.state.data['q_homeZip'] = this.value; app.searchLocation(this.value)"
                           onfocus="app.searchLocation(this.value)">
                    <div id="locDropdown" class="loc-dropdown" style="display:none;"></div>
                </div>
            </section>
        `;
    },

    async searchLocation(query) {
        const dropdown = document.getElementById('locDropdown');
        if (!dropdown) return;
        if (!query || query.length < 2) {
            dropdown.style.display = 'none';
            return;
        }
        
        if (this._searchTimeout) clearTimeout(this._searchTimeout);

        this._searchTimeout = setTimeout(async () => {
            try {
                const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=6&language=en&format=json`);
                const data = await res.json();
                
                if (data.results && data.results.length > 0) {
                    dropdown.innerHTML = data.results.map(c => {
                        const stateStr = c.admin1 ? `, ${c.admin1}` : '';
                        const countryStr = c.country_code !== 'US' ? ` (${c.country})` : '';
                        const label = `${c.name}${stateStr}${countryStr}`;
                        return `<div class="loc-option" onclick="app.selectLocation('${label.replace(/'/g, "\\'")}')">${label}</div>`;
                    }).join('');
                    dropdown.style.display = 'block';
                } else {
                    dropdown.style.display = 'none';
                }
            } catch (err) {
                console.error("Location search failed", err);
                dropdown.style.display = 'none';
            }
        }, 300);
    },
    
    selectLocation(val) {
        this.state.data['q_homeZip'] = val;
        const input = document.getElementById('locInput');
        if (input) input.value = val;
        const dropdown = document.getElementById('locDropdown');
        if (dropdown) dropdown.style.display = 'none';
    },

    createSectionScreen(label, title, description, icon1, icon2, icon3) {
        return `
            <section class="screen active" style="text-align:center;">
                <span class="badge">${label}</span>
                <h2>${title}</h2>
                <p class="description">${description}</p>
                <div class="section-features">
                    <div class="section-feat">
                        <div class="section-feat-dot">${icon1}</div>
                    </div>
                    <div class="section-feat">
                        <div class="section-feat-dot">${icon2}</div>
                    </div>
                    <div class="section-feat">
                        <div class="section-feat-dot">${icon3}</div>
                    </div>
                </div>
            </section>
        `;
    },

    createComboScreen(key, question, subtitle, options, textInput) {
        const selectedVal = this.state.data[key] || '';
        const textVal = this.state.data[textInput.id] || '';
        return `
            <section class="screen active">
                <h2>${question}</h2>
                <p class="description">${subtitle}</p>
                <div class="choice-grid">
                    ${options.map(opt => `
                        <div class="choice-card ${selectedVal === opt.id ? 'selected' : ''}"
                             data-id="${opt.id}"
                             onclick="app.selectOption(0, '${opt.id}', this, '${key}')">
                            ${opt.icon || ''}
                            <span>${opt.label}</span>
                        </div>
                    `).join('')}
                    <div class="choice-card ${selectedVal === 'other' ? 'selected' : ''}"
                         data-id="other"
                         onclick="app.selectOption(0, 'other', this, '${key}')">
                        <span>Other</span>
                    </div>
                </div>
                <div class="input-group" id="otherWrap_${key}" style="margin-top:0.5rem; ${selectedVal === 'other' ? 'display:block;' : 'display:none;'}">
                    <input type="text" class="text-input"
                           placeholder="Please specify"
                           value="${this.state.data[key + '_other'] || ''}"
                           oninput="app.state.data['${key}_other'] = this.value">
                </div>
                <div class="input-group" style="margin-top:0.5rem;">
                    <input type="text" class="text-input"
                           placeholder="${textInput.placeholder}"
                           value="${textVal}"
                           oninput="app.state.data['${textInput.id}'] = this.value">
                </div>
            </section>
        `;
    },

    createAirlineScreen() {
        const d = this.state.data;
        if (!d.q_airlineAmenities) d.q_airlineAmenities = [];
        const amenities = ['WiFi', 'Good snacks / food', 'Extra legroom', 'First / business class', 'Window seat', 'Cheap is fine'];
        return `
            <section class="screen active">
                <h2>Any airline preferences? And what matters most to you on a flight?</h2>
                <p class="description">We'll prioritize these when booking — no promises, but we'll try.</p>
                <div class="input-group">
                    <input type="text" class="text-input"
                           placeholder='Preferred airline(s)? e.g. "Delta, Southwest" or "no preference"'
                           value="${d.q_preferredAirline || ''}"
                           oninput="app.state.data['q_preferredAirline'] = this.value">
                </div>
                <p class="combo-label">What matters most on a flight?</p>
                <div class="choice-grid triple">
                    ${amenities.map(a => `
                        <div class="choice-card ${d.q_airlineAmenities.includes(a) ? 'selected' : ''}"
                             data-id="${a}"
                             onclick="app.toggleOption(0, '${a}', this, 'q_airlineAmenities')">
                            <span>${a}</span>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    },

    createChoiceScreen(step, question, subtitle, options, dataKey, gridClass = '') {
        const key = dataKey || ('q' + step);
        return `
            <section class="screen active">
                <h2>${question}</h2>
                ${subtitle ? '<p class="description">' + subtitle + '</p>' : ''}
                <div class="choice-grid ${gridClass}">
                    ${options.map(opt => `
                        <div class="choice-card ${this.state.data[key] === opt.id ? 'selected' : ''}"
                             data-id="${opt.id}"
                             onclick="app.selectOption(${step}, '${opt.id}', this, '${key}')">
                            ${opt.icon || ''}
                            <span>${opt.label}</span>
                        </div>
                    `).join('')}
                    <div class="choice-card ${this.state.data[key] === 'other' ? 'selected' : ''}"
                         data-id="other"
                         onclick="app.selectOption(${step}, 'other', this, '${key}')">
                        <span>Other</span>
                    </div>
                </div>
                <div class="input-group" id="otherWrap_${key}" style="margin-top:0.5rem; ${this.state.data[key] === 'other' ? 'display:block;' : 'display:none;'}">
                    <input type="text" class="text-input"
                           placeholder="Please specify"
                           value="${this.state.data[key + '_other'] || ''}"
                           oninput="app.state.data['${key}_other'] = this.value">
                </div>
            </section>
        `;
    },

    createMultiSelectScreen(step, question, subtitle, options, dataKey) {
        const key = dataKey || ('q' + step);
        if (!this.state.data[key]) this.state.data[key] = [];
        return `
            <section class="screen active">
                <h2>${question}</h2>
                ${subtitle ? '<p class="description">' + subtitle + '</p>' : ''}
                <div class="choice-grid triple">
                    ${options.map(opt => `
                        <div class="choice-card ${this.state.data[key].includes(opt) ? 'selected' : ''}"
                             data-id="${opt}"
                             onclick="app.toggleOption(${step}, '${opt}', this, '${key}')">
                            <span>${opt}</span>
                        </div>
                    `).join('')}
                    <div class="choice-card ${this.state.data[key].includes('other') ? 'selected' : ''}"
                         data-id="other"
                         onclick="app.toggleOption(${step}, 'other', this, '${key}')">
                        <span>Other</span>
                    </div>
                </div>
                <div class="input-group" id="otherWrap_${key}" style="margin-top:0.5rem; ${this.state.data[key].includes('other') ? 'display:block;' : 'display:none;'}">
                    <input type="text" class="text-input"
                           placeholder="Please specify"
                           value="${this.state.data[key + '_other'] || ''}"
                           oninput="app.state.data['${key}_other'] = this.value">
                </div>
            </section>
        `;
    },

    createInputScreen(step, question, subtitle, inputs) {
        return `
            <section class="screen active">
                <h2>${question}</h2>
                ${subtitle ? '<p class="description">' + subtitle + '</p>' : ''}
                <div class="input-group">
                    ${inputs.map(input => `
                        <input type="text" class="text-input"
                               placeholder="${input.placeholder}"
                               value="${this.state.data[input.id] || ''}"
                               oninput="app.state.data['${input.id}'] = this.value">
                    `).join('')}
                </div>
            </section>
        `;
    },

    createContactScreen() {
        const d = this.state.data;
        return `
            <section class="screen active">
                <h2>Where should we send<br><em>your results?</em></h2>
                <p class="description">We'll use this to share your personalized travel profile. No spam, ever.</p>
                <div class="input-group">
                    <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;">
                        <input type="text" class="text-input"
                               placeholder="First name"
                               value="${d.firstName || ''}"
                               oninput="app.state.data['firstName'] = this.value">
                        <input type="text" class="text-input"
                               placeholder="Last name"
                               value="${d.lastName || ''}"
                               oninput="app.state.data['lastName'] = this.value">
                    </div>
                    <input type="email" class="text-input"
                           placeholder="Email address"
                           value="${d.email || ''}"
                           oninput="app.state.data['email'] = this.value">
                    <input type="tel" class="text-input"
                           placeholder="Phone number (optional)"
                           value="${d.phone || ''}"
                           oninput="app.state.data['phone'] = this.value">
                </div>
            </section>
        `;
    },

    selectOption(step, id, el, key) {
        this.state.data[key] = id;
        const parent = el.parentElement;
        parent.querySelectorAll('.choice-card').forEach(card => card.classList.remove('selected'));
        el.classList.add('selected');

        const wrap = document.getElementById('otherWrap_' + key);
        if (wrap) {
            wrap.style.display = id === 'other' ? 'block' : 'none';
        }
    },

    toggleOption(step, id, el, key) {
        if (!this.state.data[key]) this.state.data[key] = [];
        const arr = this.state.data[key];
        const idx = arr.indexOf(id);
        if (idx > -1) {
            arr.splice(idx, 1);
            el.classList.remove('selected');
        } else {
            arr.push(id);
            el.classList.add('selected');
        }

        const wrap = document.getElementById('otherWrap_' + key);
        if (wrap) {
            wrap.style.display = arr.includes('other') ? 'block' : 'none';
        }
    },

    buildProfileSummary() {
        const d = this.state.data;
        const traits = [];

        const addTrait = (map, key) => {
            if (!d[key]) return;
            if (d[key] === 'other' && d[key + '_other']) {
                traits.push('Other: ' + d[key + '_other']);
            } else if (map[d[key]]) {
                traits.push(map[d[key]]);
            } else if (d[key] !== 'other') {
                traits.push(d[key]);
            }
        };

        const rechargeMap = {
            relax: 'Recharges with stillness',
            explore: 'Recharges through exploration',
            nature: 'Recharges in nature',
            food: 'Recharges over great meals'
        };
        addTrait(rechargeMap, 'q1');

        const energyMap = {
            quiet: 'Low-key energy · Early nights',
            rooftop: 'Social · Enjoys atmosphere',
            new_spot: 'Foodie · Adventurous palate',
            late: 'High-energy · Night owl'
        };
        addTrait(energyMap, 'q2');

        const dealbreakMap = {
            bad_food: 'Food quality is non-negotiable',
            crowds: 'Avoids tourist traps',
            slow: 'Needs stimulation · Fast-paced',
            no_down: 'Needs downtime · Hates packed schedules',
            weather: 'Weather-sensitive · Prefers warm',
            hotel: 'Values comfort · Accommodations matter'
        };
        addTrait(dealbreakMap, 'q3');

        const surpriseMap = {
            love: 'Loves surprises',
            trust: 'Open to surprises with trust',
            hint: 'Prefers a general idea',
            know: 'Prefers full transparency'
        };
        addTrait(surpriseMap, 'q4');

        const weekendMap = {
            chill: 'Relaxation-focused · Spa & dining',
            culture: 'Culture-seeker · Local discovery',
            active: 'Adventure-driven · Outdoors',
            party: 'Social butterfly · Nightlife'
        };
        addTrait(weekendMap, 'q6');

        const budgetMap = {
            u400: 'Budget-conscious traveler',
            u700: 'Moderate spender',
            u1100: 'Comfortable mid-range',
            u1800: 'Premium experiences',
            u3000: 'Luxury-oriented',
            any: 'No budget limits'
        };
        addTrait(budgetMap, 'q7');

        if (d.q5 && d.q5.length > 0 && !d.q5.includes('None of these')) {
            const diets = d.q5.map(v => (v === 'other' && d.q5_other) ? 'Other: ' + d.q5_other : v);
            if (diets.some(v => v !== 'other')) {
                traits.push('Dietary: ' + diets.filter(v => v !== 'other').join(', '));
            }
        }

        const flightMap = {
            direct_only: 'Direct flights only',
            one_layover: 'Okay with 1 layover',
            layovers_ok: 'Enjoys layover breaks',
            cheapest: 'Price over convenience'
        };
        addTrait(flightMap, 'q_flight');

        const tripLenMap = {
            weekend: 'Weekend getaway (2–3 days)',
            short: 'Short trip (4–5 days)',
            week: 'Full week (6–8 days)',
            extended: 'Extended adventure (9+ days)',
            unsure: 'Trip length flexible'
        };
        addTrait(tripLenMap, 'q_tripLength');

        const groupMap = {
            solo: 'Solo traveler',
            couple: 'Romantic trip',
            girls: 'Girls trip',
            friends: 'Friend group',
            family: 'Family trip',
            work: 'Work/team trip'
        };
        addTrait(groupMap, 'q_groupType');

        const weatherMap = {
            warm_sunny: 'Warm & sunny · non-negotiable',
            cool_crisp: 'Open to cool weather',
            all_seasons: 'All-season traveler',
            no_cold: 'No cold weather',
            packed_already: 'Season-specific packing'
        };
        addTrait(weatherMap, 'q_weather');

        return traits;
    },

    buildResultsScreen() {
        const traits = this.buildProfileSummary();
        const d = this.state.data;

        let locationLine = '';
        if (d.home) locationLine += `<span style="display:block; margin-top:0.75rem; padding-top:0.75rem; border-top:0.5px solid var(--color-border);">Based in ${d.home}</span>`;
        if (d.dream) locationLine += `<span style="display:block;">Dreaming of ${d.dream}</span>`;
        if (d.loved) locationLine += `<span style="display:block;">Loved ${d.loved}</span>`;

        return `
            <section class="screen active" style="text-align:center;">
                <svg style="width:64px;height:64px;margin:0 auto 2rem;display:block" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="23" stroke="var(--color-accent)" stroke-width="0.5"/>
                    <path d="M14 24l7 7 13-13" stroke="var(--color-primary)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <h2>You're all set.</h2>
                <p class="description">Thanks for taking the quiz! Your travel personality profile is complete. We'll be in touch soon with something tailored just for you.</p>
                <div style="background: #EFE8D8; border-radius: var(--radius-md); padding: 2rem; max-width: 420px; margin: 0 auto; text-align: left;">
                    <span class="progress-label" style="display:block; margin-bottom: 0.75rem;">Your profile summary</span>
                    <p style="font-size: 0.9rem; line-height: 2; color: var(--color-primary);">
                        ${traits.length > 0 ? traits.join('<br>') : 'Complete all questions to see your profile'}
                        ${locationLine}
                        <span style="color:var(--color-muted); font-size:0.75rem; margin-top:0.75rem; display:block">Based on your responses</span>
                    </p>
                </div>
            </section>
        `;
    },

    async submitSurvey() {
        const payload = JSON.parse(JSON.stringify(this.state.data));
        
        // Process "other" fields before submission
        Object.keys(payload).forEach(key => {
            if (payload[key] === 'other' && payload[key + '_other']) {
                payload[key] = 'Other: ' + payload[key + '_other'];
            } else if (Array.isArray(payload[key]) && payload[key].includes('other') && payload[key + '_other']) {
                const idx = payload[key].indexOf('other');
                payload[key][idx] = 'Other: ' + payload[key + '_other'];
            }
        });

        try {
            const res = await fetch('/api/requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const json = await res.json();
            if (res.ok) {
                console.log('Survey submitted:', json.id);
            } else {
                console.error('Submission error:', json.error);
            }
        } catch (err) {
            console.error('Network error:', err.message);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => app.init());
