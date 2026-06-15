document.addEventListener('DOMContentLoaded', () => {

    // Custom Cursor removed for Techfest theme

    // --- 2. Horizontal Scroll Logic ---
    const scrollWrapper = document.getElementById('scrollWrapper');
    const horizontalTrack = document.getElementById('horizontalTrack');
    
    function calcScroll() {
        if (!scrollWrapper || !horizontalTrack) return;
        
        // Get dimensions
        const wrapperRect = scrollWrapper.getBoundingClientRect();
        const wrapperTop = wrapperRect.top;
        const wrapperHeight = wrapperRect.height;
        const windowHeight = window.innerHeight;
        
        // Calculate scroll progress within the wrapper (0 to 1)
        // Starts when wrapper hits top of viewport
        let progress = 0;
        
        if (wrapperTop <= 0) {
            // How far we have scrolled inside the wrapper
            const scrolledDistance = Math.abs(wrapperTop);
            // The total scrollable distance inside the wrapper
            const totalScrollable = wrapperHeight - windowHeight;
            
            progress = scrolledDistance / totalScrollable;
            
            // Clamp progress between 0 and 1
            progress = Math.max(0, Math.min(1, progress));
        }
        
        // Calculate the maximum X translation
        // Total track width minus the window width
        const maxTranslateX = horizontalTrack.scrollWidth - window.innerWidth + (window.innerWidth * 0.1); 
        
        // Apply transform
        horizontalTrack.style.transform = `translateX(-${progress * maxTranslateX}px)`;
    }

    window.addEventListener('scroll', calcScroll);
    window.addEventListener('resize', calcScroll);
    calcScroll(); // Init

    // --- 3. Hover Image Reveal Logic ---
    const hoverItems = document.querySelectorAll('.hover-item');
    const hoverImageBox = document.getElementById('hoverImageBox');
    
    const hoverImageDesc = document.getElementById('hoverImageDesc');

    hoverItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            hoverImageBox.classList.add('active');
            if (hoverImageDesc && item.dataset.desc) {
                hoverImageDesc.textContent = item.dataset.desc;
            }
        });
        
        item.addEventListener('mouseleave', () => {
            hoverImageBox.classList.remove('active');
        });
        
        item.addEventListener('mousemove', (e) => {
            // Track cursor only within the section, slightly offset
            hoverImageBox.style.left = `${e.clientX + 50}px`;
            hoverImageBox.style.top = `${e.clientY}px`;
        });
    });

    // --- 4. Stat Counting Animation ---
    const statNums = document.querySelectorAll('.stat-num');
    let counted = false;

    const countUp = () => {
        statNums.forEach(stat => {
            const target = +stat.getAttribute('data-target');
            const duration = 2000; // ms
            const increment = target / (duration / 16); // assuming ~60fps
            
            let current = 0;
            const updateCount = () => {
                current += increment;
                if(current < target) {
                    stat.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCount);
                } else {
                    stat.innerText = target;
                }
            };
            updateCount();
        });
    };

    const statSection = document.getElementById('statSection');
    if (statSection) {
        window.addEventListener('scroll', () => {
            if(counted) return;
            const rect = statSection.getBoundingClientRect();
            if(rect.top < window.innerHeight && rect.bottom >= 0) {
                countUp();
                counted = true;
            }
        });
    }

    // Theme Toggle removed for global Techfest theme

    // --- 6. Scroll Reveal Observer ---
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-scale');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: "0px 0px -50px 0px" });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 7. Unified Calendar Explorer Logic ---
    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonthYear = document.getElementById('currentMonthYear');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const dynamicEventsGrid = document.getElementById('dynamicEventsGrid');
    const explorerTitle = document.getElementById('explorerTitle');
    const showAllEventsBtn = document.getElementById('showAllEventsBtn');

    let currentDate = new Date();
    let eventsDB = []; // Global store for fetched events
    let eventRotationInterval = null;

    // Fetch Events from Node Backend
    const fetchEvents = async () => {
        try {
            const response = await fetch('http://localhost:5005/api/events');
            if (response.ok) {
                const data = await response.json();
                eventsDB = data.events || [];
                renderDynamicEvents();
            }
        } catch (err) {
            console.error("Failed to fetch events from backend:", err);
            // Fallback mock if backend is down
            eventsDB = [
                { 'Event Name ': 'Server Offline', 'Descrptions ': 'Could not fetch live events from Google Sheets.', 'Proposed Date ': 'N/A', 'Club Name ': 'System' }
            ];
            renderDynamicEvents();
        }
    };

    const renderCards = (eventsToRender, isStatic = false) => {
        if (!dynamicEventsGrid) return;
        dynamicEventsGrid.innerHTML = '';
        
        if (eventsToRender.length === 0) {
            dynamicEventsGrid.innerHTML = `<p style="color: var(--gray); font-size: 1.25rem; padding: 2rem;">No specific events scheduled. Stay tuned for updates!</p>`;
            return;
        }

        eventsToRender.forEach((ev, index) => {
            const card = document.createElement('div');
            card.className = `event-card glass-card ${isStatic ? '' : 'hidden'}`;
            
            const eventName = ev['Event Name'] || ev['Event Name '] || 'Unknown Event';
            const clubKey = Object.keys(ev).find(k => k.toLowerCase() === 'club name' || k.toLowerCase() === 'club name ');
            const clubName = clubKey ? ev[clubKey] : 'CU Club';
            const desc = ev['Descrptions'] || ev['Descrptions '] || 'No description available.';
            const dateStr = ev['Proposed Date'] || ev['Proposed Date '] || 'TBD';
            const activityType = ev['Type of Activity'] || ev['Type of Activity '] || 'Event';

            card.innerHTML = `
                <div class="event-meta">${clubName.toUpperCase()} • ${dateStr.toUpperCase()}</div>
                <h3>${eventName}</h3>
                <p style="font-size: 0.9rem; margin-bottom: 1rem; color: var(--gray);">${activityType}</p>
                <p>${desc}</p>
                <a href="#" class="event-cta">Learn More &rarr;</a>
            `;
            dynamicEventsGrid.appendChild(card);
            
            if (!isStatic) {
                // Staggered fade in animation
                setTimeout(() => {
                    card.classList.remove('hidden');
                }, 100 * index);
            }
        });
    };

    const renderDynamicEvents = () => {
        if (!dynamicEventsGrid) return;
        
        explorerTitle.textContent = 'Featured Upcoming Events';
        
        // Pick 7 random events for short, punchy display
        const pickRandomEvents = (arr, num) => [...arr].sort(() => 0.5 - Math.random()).slice(0, num);

        if (eventsDB.length <= 7) {
            renderCards(eventsDB);
        } else {
            renderCards(pickRandomEvents(eventsDB, 7));
            
            // Start rotation every 8 seconds
            if (!eventRotationInterval) {
                eventRotationInterval = setInterval(() => {
                    // Smooth transition out
                    dynamicEventsGrid.style.opacity = '0';
                    dynamicEventsGrid.style.transition = 'opacity 0.4s ease';
                    
                    setTimeout(() => {
                        renderCards(pickRandomEvents(eventsDB, 7), true); // true = no staggered animation delay
                        dynamicEventsGrid.style.opacity = '1';
                    }, 400);
                }, 8000);
            }
        }
    };

    // Aesthetic Mini Calendar Logic with Fuzzy Filtering
    const renderCalendar = () => {
        if (!calendarGrid) return;

        calendarGrid.innerHTML = '';
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        const currentMonthName = monthNames[month];
        const shortMonthName = currentMonthName.substring(0, 3);
        
        currentMonthYear.textContent = `${currentMonthName} ${year}`;

        const firstDayIndex = new Date(year, month, 1).getDay();
        const lastDayDate = new Date(year, month + 1, 0).getDate();

        for (let i = 0; i < firstDayIndex; i++) {
            const emptyDiv = document.createElement('div');
            emptyDiv.classList.add('cal-day', 'empty');
            calendarGrid.appendChild(emptyDiv);
        }

        for (let i = 1; i <= lastDayDate; i++) {
            const dayDiv = document.createElement('div');
            dayDiv.classList.add('cal-day');
            dayDiv.textContent = i;
            
            // Randomly sprinkle "has-event" dots purely for aesthetic since dates are vague
            if (Math.random() > 0.85) {
                dayDiv.classList.add('has-event');
            }

            dayDiv.addEventListener('click', () => {
                document.querySelectorAll('.cal-day').forEach(d => d.classList.remove('active'));
                dayDiv.classList.add('active');
                
                // Fuzzy filter: Show events that match the Month, Day, or broad recurring terms
                if (eventRotationInterval) {
                    clearInterval(eventRotationInterval);
                    eventRotationInterval = null;
                }
                
                dynamicEventsGrid.style.opacity = '1';
                explorerTitle.textContent = `Events around ${i} ${currentMonthName}`;
                
                const filteredEvents = eventsDB.filter(ev => {
                    const dateStr = (ev['Proposed Date'] || ev['Proposed Date '] || '').toLowerCase();
                    // If the date string has the day number, or month name, or is recurring
                    return dateStr.includes(i.toString()) || 
                           dateStr.includes(shortMonthName.toLowerCase()) || 
                           dateStr.includes('monthly') || 
                           dateStr.includes('semester');
                });
                
                renderCards(filteredEvents);
            });

            calendarGrid.appendChild(dayDiv);
        }
    };

    if (prevMonthBtn && nextMonthBtn) {
        prevMonthBtn.addEventListener('click', () => {
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderCalendar();
        });
        nextMonthBtn.addEventListener('click', () => {
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderCalendar();
        });
        
        if(showAllEventsBtn) {
            showAllEventsBtn.addEventListener('click', () => {
                document.querySelectorAll('.cal-day').forEach(d => d.classList.remove('active'));
                if (eventRotationInterval) {
                    clearInterval(eventRotationInterval);
                    eventRotationInterval = null;
                }
                explorerTitle.textContent = 'All Proposed Events';
                renderCards(eventsDB);
            });
        }

        renderCalendar();
        fetchEvents(); // Fetch live sheets data
    }

    // --- 8. Auth Toggle Logic ---
    const authToggleLink = document.getElementById('authToggleLink');
    if (authToggleLink) {
        const authHeading = document.getElementById('authHeading');
        const authSubheading = document.getElementById('authSubheading');
        const authSubmitBtn = document.getElementById('authSubmitBtn');
        const authToggleText = document.getElementById('authToggleText');
        const nameInput = document.getElementById('nameInput');
        const authContainer = document.getElementById('authContainer');
        
        let isLogin = false;

        authToggleLink.addEventListener('click', () => {
            isLogin = !isLogin;
            
            // Fade out text elements for smooth transition
            authHeading.style.opacity = '0';
            authSubheading.style.opacity = '0';
            authSubmitBtn.style.opacity = '0';
            
            setTimeout(() => {
                if (isLogin) {
                    authHeading.innerHTML = `WELCOME BACK <br> <span class="text-primary">CHAMP</span>`;
                    authSubheading.textContent = 'Sign in to access your dashboard, clubs, and events.';
                    nameInput.style.display = 'none';
                    nameInput.removeAttribute('required');
                    authSubmitBtn.textContent = 'LOGIN';
                    authToggleText.textContent = "Don't have an account?";
                    authToggleLink.textContent = 'Sign up here';
                } else {
                    authHeading.innerHTML = `LET'S WELCOME YOU TO THIS <br> <span class="text-primary">VIBRANT ECOSYSTEM</span>`;
                    authSubheading.textContent = 'Create your account to access your dashboard, clubs, and events.';
                    nameInput.style.display = 'block';
                    nameInput.setAttribute('required', 'true');
                    authSubmitBtn.textContent = 'SIGN UP';
                    authToggleText.textContent = 'Already have an account?';
                    authToggleLink.textContent = 'Login here';
                }
                
                // Fade back in
                authHeading.style.transition = 'opacity 0.3s ease';
                authHeading.style.opacity = '1';
                authSubheading.style.opacity = '1';
                authSubmitBtn.style.transition = 'opacity 0.3s ease';
                authSubmitBtn.style.opacity = '1';
            }, 300);
        });

        // --- 9. Auth Form Submission (Fetch API to Node.js Backend) ---
        const authForm = document.getElementById('authForm');
        authForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const emailInput = authForm.querySelector('input[type="email"]').value;
            const passInput = authForm.querySelector('input[type="password"]').value;
            const nameVal = nameInput.value;

            // Simple visual feedback
            const originalBtnText = authSubmitBtn.textContent;
            authSubmitBtn.textContent = 'PROCESSING...';
            authSubmitBtn.disabled = true;

            try {
                const endpoint = isLogin ? 'http://localhost:5005/api/auth/login' : 'http://localhost:5005/api/auth/signup';
                const payload = isLogin 
                    ? { email: emailInput, password: passInput } 
                    : { name: nameVal, email: emailInput, password: passInput };

                const response = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                const data = await response.json();

                if (response.ok && data.success) {
                    alert(`${data.message}! Role detected: ${data.role}`);
                    
                    // Store user data in localStorage
                    localStorage.setItem('userRole', data.role);
                    if (data.name) localStorage.setItem('userName', data.name);
                    if (data.clubName) localStorage.setItem('userClub', data.clubName);
                    
                    // Routing Logic based on Role
                    if (data.role === 'Admin') window.location.href = 'admin-dashboard.html';
                    else if (data.role === 'CFC') window.location.href = 'faculty-dashboard.html';
                    else if (data.role === 'Secretaries') window.location.href = 'secretary-dashboard.html';
                    else window.location.href = 'student-dashboard.html'; // Default General
                } else {
                    alert(`Error: ${data.error || data.message || 'Authentication failed'}`);
                }
            } catch (err) {
                console.error("Auth Request Failed:", err);
                alert("Could not connect to the backend server. Is it running?");
            } finally {
                authSubmitBtn.textContent = originalBtnText;
                authSubmitBtn.disabled = false;
            }
        });
    }

});
