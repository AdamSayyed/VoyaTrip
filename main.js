/* main.js */
console.log('Tripstart Traveler Intake Form initialized.');

const app = {
    state: {
        step: 0,
        totalSteps: 8,
        data: {},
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
            'Contact info',
            'Profile complete'
        ],
        subs: [
            'Takes about 4 minutes · no wrong answers',
            'Question 1 of 8',
            'Question 2 of 8',
            'Question 3 of 8',
            'Question 4 of 8',
            'Question 5 of 8',
            'Question 6 of 8',
            'Question 7 of 8',
            'Question 8 of 8',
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

    updateHeader(n) {
        const { titles, subs, totalSteps } = this.state;
        this.elements.headerTitle.textContent = titles[n] || titles[0];
        this.elements.headerSub.textContent = subs[n] || subs[0];
        
        const pct = n === 0 ? 0 : n >= 10 ? 100 : Math.round((n / (totalSteps + 1)) * 100);
        this.elements.progressFill.style.width = `${pct}%`;
        
        const labels = ['Start', '1 of 8', '2 of 8', '3 of 8', '4 of 8', '5 of 8', '6 of 8', '7 of 8', '8 of 8', 'Final step', 'Done'];
        this.elements.progressLabel.textContent = labels[n] || '';
    },

    goTo(n) {
        if (n === 10 && !this.validateContact()) return;
        if (n === 10) {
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
        this.elements.btnBack.onclick = () => this.goTo(this.state.step - 1);
        this.elements.btnNext.onclick = () => this.goTo(this.state.step + 1);
    },

    updateNav(n) {
        const { nav, btnBack, btnNext } = this.elements;
        
        if (n === 0 || n === 10) {
            nav.style.display = 'none';
            return;
        }
        
        nav.style.display = 'flex';
        
        if (n === 1) btnBack.classList.add('invisible');
        else btnBack.classList.remove('invisible');
        
        if (n === 9) {
            btnNext.textContent = 'See my results →';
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
            case 1: return this.createChoiceScreen(1, "How do you recharge after a stressful week?", [
                { id: 'relax', label: 'Beach, do absolutely nothing', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><path d="M3 13s2-4 6-4 6 4 6 4" stroke="currentColor" stroke-width="1" stroke-linecap="round"/><circle cx="9" cy="6" r="2.5" stroke="currentColor" stroke-width="1"/></svg>' },
                { id: 'explore', label: 'Explore a new neighborhood', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><path d="M3 14V7l6-4.5L15 7v7" stroke="currentColor" stroke-width="1" stroke-linecap="round"/><rect x="6" y="10" width="3" height="4" rx=".5" stroke="currentColor" stroke-width="1"/></svg>' },
                { id: 'nature', label: 'Hike or get into nature', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><path d="M3 13l4-6 3 3 2.5-4 3 7" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
                { id: 'food', label: 'Good food and a long dinner', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><path d="M9 3a4 4 0 0 1 4 4c0 3-4 8-4 8S5 10 5 7a4 4 0 0 1 4-4z" stroke="currentColor" stroke-width="1"/><circle cx="9" cy="7" r="1.2" fill="currentColor"/></svg>' }
            ]);
            case 2: return this.createChoiceScreen(2, "Your ideal Friday night, honestly?", [
                { id: 'quiet', label: 'Quiet dinner, home by 10' },
                { id: 'rooftop', label: 'Rooftop bar with good music' },
                { id: 'new_spot', label: 'Trying a restaurant I\'ve been eyeing' },
                { id: 'late', label: 'Out until 2am, minimum' }
            ]);
            case 3: return this.createChoiceScreen(3, "Pick your travel dealbreaker.", [
                { id: 'bad_food', label: 'Bad food or poor options' },
                { id: 'crowds', label: 'Too many tourists and crowds' },
                { id: 'slow', label: 'Nothing to do / too slow' },
                { id: 'no_down', label: 'No downtime, too packed' },
                { id: 'weather', label: 'Cold or bad weather' },
                { id: 'hotel', label: 'Uncomfortable or cheap hotel' }
            ]);
            case 4: return this.createChoiceScreen(4, "How do you feel about surprises?", [
                { id: 'love', label: 'Love them — the more unexpected the better' },
                { id: 'trust', label: 'Like them if I trust the planner' },
                { id: 'hint', label: 'Fine, but I need a hint' },
                { id: 'know', label: 'Honestly, I prefer to know' }
            ]);
            case 5: return this.createMultiSelectScreen(5, "Any dietary needs or physical limitations?", [
                'Vegetarian', 'Vegan', 'Gluten-free', 'Halal', 'Kosher', 'Nut allergy', 'Mobility needs', 'Fear of heights', 'None of these'
            ]);
            case 6: return this.createChoiceScreen(6, "Which of these sounds like the perfect weekend?", [
                { id: 'chill', label: 'Pool, spa, and a great dinner', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><path d="M3 12s2-3 6-3 6 3 6 3" stroke="currentColor" stroke-width="1" stroke-linecap="round"/><path d="M2 14h14" stroke="currentColor" stroke-width="1" stroke-linecap="round"/><circle cx="9" cy="5" r="2" stroke="currentColor" stroke-width="1"/></svg>' },
                { id: 'culture', label: 'Farmers market, museums, local spots', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><path d="M9 3L15 9l-6 6-6-6z" stroke="currentColor" stroke-width="1"/></svg>' },
                { id: 'active', label: 'Hiking, kayaking, something active', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><path d="M3 13l4-6 3 3 2.5-4L16 13" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
                { id: 'party', label: 'Concerts, nightlife, new people', icon: '<svg class="choice-icon" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="6" stroke="currentColor" stroke-width="1"/><path d="M6 9h6M9 6v6" stroke="currentColor" stroke-width="1" stroke-linecap="round"/></svg>' }
            ]);
            case 7: return this.createChoiceScreen(7, "What's your comfortable travel budget for a weekend trip?", [
                { id: 'u400', label: 'Under $400' },
                { id: 'u700', label: '$400–700' },
                { id: 'u1100', label: '$700–1,100' },
                { id: 'u1800', label: '$1,100–1,800' },
                { id: 'u3000', label: '$1,800–3,000' },
                { id: 'any', label: 'Whatever it takes' }
            ], 'triple');
            case 8: return this.createInputScreen(8, "Last one — where are you based, and is there anywhere you've been dying to go?", [
                { id: 'home', placeholder: 'Your home city (e.g. Baltimore, MD)' },
                { id: 'dream', placeholder: 'Dream destination or two (e.g. New Orleans, Lisbon...)' },
                { id: 'loved', placeholder: 'Anywhere you\'ve already been and loved?' }
            ]);
            case 9: return this.createContactScreen();
            case 10: return this.buildResultsScreen();
            default: return ``;
        }
    },

    buildProfileSummary() {
        const d = this.state.data;
        const traits = [];

        const rechargeMap = {
            relax: 'Recharges with stillness',
            explore: 'Recharges through exploration',
            nature: 'Recharges in nature',
            food: 'Recharges over great meals'
        };
        if (d.q1) traits.push(rechargeMap[d.q1]);

        const energyMap = {
            quiet: 'Low-key energy · Early nights',
            rooftop: 'Social · Enjoys atmosphere',
            new_spot: 'Foodie · Adventurous palate',
            late: 'High-energy · Night owl'
        };
        if (d.q2) traits.push(energyMap[d.q2]);

        const dealbreakMap = {
            bad_food: 'Food quality is non-negotiable',
            crowds: 'Avoids tourist traps',
            slow: 'Needs stimulation · Fast-paced',
            no_down: 'Needs downtime · Hates packed schedules',
            weather: 'Weather-sensitive · Prefers warm',
            hotel: 'Values comfort · Accommodations matter'
        };
        if (d.q3) traits.push(dealbreakMap[d.q3]);

        const surpriseMap = {
            love: 'Loves surprises',
            trust: 'Open to surprises with trust',
            hint: 'Prefers a general idea',
            know: 'Prefers full transparency'
        };
        if (d.q4) traits.push(surpriseMap[d.q4]);

        const weekendMap = {
            chill: 'Relaxation-focused · Spa & dining',
            culture: 'Culture-seeker · Local discovery',
            active: 'Adventure-driven · Outdoors',
            party: 'Social butterfly · Nightlife'
        };
        if (d.q6) traits.push(weekendMap[d.q6]);

        const budgetMap = {
            u400: 'Budget-conscious traveler',
            u700: 'Moderate spender',
            u1100: 'Comfortable mid-range',
            u1800: 'Premium experiences',
            u3000: 'Luxury-oriented',
            any: 'No budget limits'
        };
        if (d.q7) traits.push(budgetMap[d.q7]);

        if (d.q5 && d.q5.length > 0 && !d.q5.includes('None of these')) {
            traits.push('Dietary: ' + d.q5.join(', '));
        }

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

    createChoiceScreen(step, question, options, gridClass = '') {
        return `
            <section class="screen active">
                <h2>${question}</h2>
                <div class="choice-grid ${gridClass}">
                    ${options.map(opt => `
                        <div class="choice-card ${this.state.data['q'+step] === opt.id ? 'selected' : ''}" 
                             data-id="${opt.id}"
                             onclick="app.selectOption(${step}, '${opt.id}', this)">
                            ${opt.icon || ''}
                            <span>${opt.label}</span>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    },

    createMultiSelectScreen(step, question, options) {
        if (!this.state.data['q'+step]) this.state.data['q'+step] = [];
        return `
            <section class="screen active">
                <h2>${question}</h2>
                <div class="choice-grid triple">
                    ${options.map(opt => `
                        <div class="choice-card ${this.state.data['q'+step].includes(opt) ? 'selected' : ''}" 
                             data-id="${opt}"
                             onclick="app.toggleOption(${step}, '${opt}', this)">
                            <span>${opt}</span>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    },

    createInputScreen(step, question, inputs) {
        return `
            <section class="screen active">
                <h2>${question}</h2>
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

    selectOption(step, id, el) {
        this.state.data['q'+step] = id;
        // Targeted DOM update
        const parent = el.parentElement;
        parent.querySelectorAll('.choice-card').forEach(card => card.classList.remove('selected'));
        el.classList.add('selected');
    },

    toggleOption(step, id, el) {
        const arr = this.state.data['q'+step];
        const idx = arr.indexOf(id);
        if (idx > -1) {
            arr.splice(idx, 1);
            el.classList.remove('selected');
        } else {
            arr.push(id);
            el.classList.add('selected');
        }
    },

    async submitSurvey() {
        try {
            const res = await fetch('/api/requests', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(this.state.data)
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
