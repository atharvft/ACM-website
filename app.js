// Application data
const appData = {
  "users": [
    {"id": 1, "name": "Alice Kumar", "skills": ["JavaScript", "React", "UI/UX"], "interests": ["Web Development", "Mobile Apps"], "year": "3rd", "branch": "IT", "available": true, "projects_completed": 5},
    {"id": 2, "name": "Rahul Sharma", "skills": ["Python", "Machine Learning", "TensorFlow"], "interests": ["AI", "Data Science"], "year": "4th", "branch": "CSE", "available": true, "projects_completed": 8},
    {"id": 3, "name": "Priya Patel", "skills": ["Java", "Android", "Firebase"], "interests": ["Mobile Development", "IoT"], "year": "2nd", "branch": "IT", "available": false, "projects_completed": 3},
    {"id": 4, "name": "Arjun Singh", "skills": ["C++", "Robotics", "Arduino"], "interests": ["Robotics", "Embedded Systems"], "year": "3rd", "branch": "ECE", "available": true, "projects_completed": 6}
  ],
  "events": [
    {"id": 1, "title": "DBIT Hackathon 2025", "date": "2025-08-25", "time": "09:00", "type": "hackathon", "description": "48-hour coding marathon with exciting prizes", "registrations": 156, "max_capacity": 200, "venue": "Main Auditorium"},
    {"id": 2, "title": "AI/ML Workshop", "date": "2025-08-20", "time": "14:00", "type": "workshop", "description": "Hands-on workshop on neural networks and deep learning", "registrations": 89, "max_capacity": 100, "venue": "Lab 301"},
    {"id": 3, "title": "Tech Talk: Blockchain", "date": "2025-08-18", "time": "16:00", "type": "talk", "description": "Industry expert discussing blockchain applications", "registrations": 67, "max_capacity": 80, "venue": "Seminar Hall"},
    {"id": 4, "title": "Code Golf Competition", "date": "2025-08-30", "time": "11:00", "type": "competition", "description": "Write the shortest code to solve algorithmic challenges", "registrations": 34, "max_capacity": 50, "venue": "Computer Lab"}
  ],
  "mentors": [
    {"id": 1, "name": "Dr. Amit Verma", "expertise": ["Web Development", "Cloud Computing"], "role": "mentor", "experience": "8 years", "rating": 4.8, "mentees": 12, "available_slots": ["Mon 2-4 PM", "Wed 3-5 PM"]},
    {"id": 2, "name": "Sarah Gupta", "expertise": ["Data Science", "Python"], "role": "mentor", "experience": "5 years", "rating": 4.9, "mentees": 8, "available_slots": ["Tue 10-12 PM", "Fri 4-6 PM"]},
    {"id": 3, "name": "Vikram Joshi", "expertise": ["Mobile Development", "React Native"], "role": "mentor", "experience": "6 years", "rating": 4.7, "mentees": 10, "available_slots": ["Thu 1-3 PM", "Sat 10-12 PM"]}
  ],
  "achievements": [
    {"id": 1, "title": "Smart India Hackathon Winner", "description": "DBIT team won 1st place with IoT-based traffic management system", "date": "2025-07-15", "type": "hackathon", "participants": ["Alice Kumar", "Rahul Sharma", "Arjun Singh"], "prize": "₹1,00,000"},
    {"id": 2, "title": "Research Publication", "description": "ACM paper on 'Quantum Computing Applications in Cryptography' published", "date": "2025-06-20", "type": "research", "participants": ["Dr. Amit Verma", "Priya Patel"], "impact": "50+ citations"},
    {"id": 3, "title": "Open Source Contribution", "description": "Teknack members contributed 500+ commits to major open source projects", "date": "2025-08-01", "type": "contribution", "participants": ["Multiple members"], "impact": "Community recognition"}
  ],
  "ideas": [
    {"id": 1, "title": "Campus Navigation AR App", "description": "Augmented reality app to help new students navigate the campus using phone camera", "author": "Alice Kumar", "votes": 23, "status": "idea", "members": ["Alice Kumar"], "created_date": "2025-08-10", "tags": ["AR", "Mobile", "Navigation"]},
    {"id": 2, "title": "Smart Attendance System", "description": "AI-powered facial recognition system for automatic attendance tracking", "author": "Rahul Sharma", "votes": 18, "status": "development", "members": ["Rahul Sharma", "Priya Patel"], "created_date": "2025-08-05", "tags": ["AI", "Recognition", "Automation"]},
    {"id": 3, "title": "Eco-Friendly Campus Tracker", "description": "IoT sensors to monitor energy consumption and suggest eco-friendly practices", "author": "Arjun Singh", "votes": 31, "status": "prototype", "members": ["Arjun Singh", "Alice Kumar", "Vikram Joshi"], "created_date": "2025-07-28", "tags": ["IoT", "Environment", "Sensors"]}
  ],
  "stats": {
    "total_members": 450,
    "active_projects": 23,
    "completed_projects": 87,
    "total_events": 156,
    "hackathon_wins": 12,
    "research_papers": 34
  }
};

// Application state
let currentUser = null;
let votedIdeas = [];
let registeredEvents = [];

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing DBIT Tech Hub...');
    initializeApp();
    setupEventListeners();
    loadOverviewData();
});

function initializeApp() {
    // Load user profile if exists
    try {
        const savedProfile = localStorage.getItem('userProfile');
        if (savedProfile) {
            currentUser = JSON.parse(savedProfile);
        }
        
        const savedVotedIdeas = localStorage.getItem('votedIdeas');
        if (savedVotedIdeas) {
            votedIdeas = JSON.parse(savedVotedIdeas);
        }
        
        const savedRegisteredEvents = localStorage.getItem('registeredEvents');
        if (savedRegisteredEvents) {
            registeredEvents = JSON.parse(savedRegisteredEvents);
        }
    } catch (error) {
        console.log('No saved data found or error loading data');
    }

    // Initialize all sections with data
    loadMembersData();
    loadEventsData();
    loadMentorsData();
    loadAchievementsData();
    loadIdeasData();
}

function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Navigation event listeners
    const navItems = document.querySelectorAll('.nav__item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const targetTab = this.getAttribute('data-tab');
            console.log('Switching to tab:', targetTab);
            switchTab(targetTab);
        });
    });

    // Feature cards navigation
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('data-target');
            console.log('Feature card clicked:', target);
            switchTab(target);
        });
    });

    // Modal close buttons
    const modalCloseButtons = document.querySelectorAll('.modal__close');
    modalCloseButtons.forEach(closeBtn => {
        closeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal(this.closest('.modal'));
        });
    });

    // Close modals on outside click
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });

    // Profile creation
    const createProfileBtn = document.getElementById('create-profile-btn');
    if (createProfileBtn) {
        createProfileBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal('profile-modal');
        });
    }

    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileSubmission);
    }

    // Event modal
    const addEventBtn = document.getElementById('add-event-btn');
    if (addEventBtn) {
        addEventBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Event creation feature coming soon!');
        });
    }

    // Idea submission
    const submitIdeaBtn = document.getElementById('submit-idea-btn');
    if (submitIdeaBtn) {
        submitIdeaBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal('idea-modal');
        });
    }

    const ideaForm = document.getElementById('idea-form');
    if (ideaForm) {
        ideaForm.addEventListener('submit', handleIdeaSubmission);
    }

    // Filters
    setupFilters();

    // Mentor toggle
    const findMentorBtn = document.getElementById('find-mentor-btn');
    const becomeMentorBtn = document.getElementById('become-mentor-btn');
    
    if (findMentorBtn) {
        findMentorBtn.addEventListener('click', function(e) {
            e.preventDefault();
            findMentorBtn.classList.add('btn--primary');
            findMentorBtn.classList.remove('btn--outline');
            becomeMentorBtn.classList.remove('btn--primary');
            becomeMentorBtn.classList.add('btn--outline');
            loadMentorsData();
        });
    }

    if (becomeMentorBtn) {
        becomeMentorBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Mentor registration feature coming soon!');
        });
    }
}

function setupFilters() {
    // Members filters
    const skillSearch = document.getElementById('skill-search');
    const availabilityFilter = document.getElementById('availability-filter');
    const yearFilter = document.getElementById('year-filter');

    if (skillSearch) skillSearch.addEventListener('input', filterMembers);
    if (availabilityFilter) availabilityFilter.addEventListener('change', filterMembers);
    if (yearFilter) yearFilter.addEventListener('change', filterMembers);

    // Ideas filters
    const statusFilter = document.getElementById('idea-status-filter');
    const sortFilter = document.getElementById('idea-sort');

    if (statusFilter) statusFilter.addEventListener('change', filterIdeas);
    if (sortFilter) sortFilter.addEventListener('change', filterIdeas);
}

function switchTab(targetTab) {
    console.log('Switching to tab:', targetTab);
    
    // Update navigation
    const navItems = document.querySelectorAll('.nav__item');
    navItems.forEach(item => {
        if (item.getAttribute('data-tab') === targetTab) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Update sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        if (section.id === targetTab) {
            section.classList.add('active');
        } else {
            section.classList.remove('active');
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modal) {
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    const notificationMessage = notification.querySelector('.notification__message');
    
    if (notificationMessage) {
        notificationMessage.textContent = message;
        notification.classList.remove('hidden');
        
        setTimeout(() => {
            notification.classList.add('hidden');
        }, 3000);
    }
}

function loadOverviewData() {
    // Update stats
    const totalMembersEl = document.getElementById('total-members');
    const activeProjectsEl = document.getElementById('active-projects');
    const totalEventsEl = document.getElementById('total-events');
    const hackathonWinsEl = document.getElementById('hackathon-wins');
    
    if (totalMembersEl) totalMembersEl.textContent = appData.stats.total_members;
    if (activeProjectsEl) activeProjectsEl.textContent = appData.stats.active_projects;
    if (totalEventsEl) totalEventsEl.textContent = appData.stats.total_events;
    if (hackathonWinsEl) hackathonWinsEl.textContent = appData.stats.hackathon_wins;
}

function loadMembersData() {
    const membersGrid = document.getElementById('members-grid');
    if (!membersGrid) return;
    
    const filteredMembers = getFilteredMembers();
    
    membersGrid.innerHTML = filteredMembers.map(member => `
        <div class="member-card">
            <div class="member-card__header">
                <div>
                    <h4 class="member-card__name">${member.name}</h4>
                    <div class="member-card__year">${member.year} Year ${member.branch}</div>
                </div>
                <div class="member-card__availability ${member.available ? 'available' : 'busy'}"></div>
            </div>
            
            <div class="member-card__skills">
                <div class="member-card__skills-title">Skills</div>
                <div class="skill-tags">
                    ${member.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
            
            <div class="member-card__projects">
                ${member.projects_completed} projects completed
            </div>
            
            <div class="member-card__actions">
                <button class="btn btn--sm btn--primary" onclick="connectWithMember(${member.id})">
                    Connect
                </button>
                <button class="btn btn--sm btn--outline" onclick="viewMemberProfile(${member.id})">
                    View Profile
                </button>
            </div>
        </div>
    `).join('');
}

function getFilteredMembers() {
    let filtered = [...appData.users];
    
    const skillSearch = document.getElementById('skill-search');
    const availabilityFilter = document.getElementById('availability-filter');
    const yearFilter = document.getElementById('year-filter');
    
    const skillSearchValue = skillSearch ? skillSearch.value.toLowerCase() : '';
    const availabilityValue = availabilityFilter ? availabilityFilter.value : '';
    const yearValue = yearFilter ? yearFilter.value : '';
    
    if (skillSearchValue) {
        filtered = filtered.filter(member => 
            member.skills.some(skill => skill.toLowerCase().includes(skillSearchValue)) ||
            member.interests.some(interest => interest.toLowerCase().includes(skillSearchValue))
        );
    }
    
    if (availabilityValue) {
        filtered = filtered.filter(member => 
            availabilityValue === 'available' ? member.available : !member.available
        );
    }
    
    if (yearValue) {
        filtered = filtered.filter(member => member.year === yearValue);
    }
    
    return filtered;
}

function filterMembers() {
    loadMembersData();
}

function connectWithMember(memberId) {
    const member = appData.users.find(u => u.id === memberId);
    if (member) {
        showNotification(`Connection request sent to ${member.name}!`);
    }
}

function viewMemberProfile(memberId) {
    const member = appData.users.find(u => u.id === memberId);
    if (member) {
        showNotification(`Viewing ${member.name}'s profile...`);
    }
}

function loadEventsData() {
    const eventsTimeline = document.getElementById('events-timeline');
    if (!eventsTimeline) return;
    
    eventsTimeline.innerHTML = appData.events.map(event => {
        const eventDate = new Date(`${event.date}T${event.time}`);
        const now = new Date();
        const isUpcoming = eventDate > now;
        const countdown = isUpcoming ? getCountdown(eventDate) : '';
        
        return `
            <div class="event-card" onclick="openEventModal(${event.id})">
                <div class="event-card__header">
                    <h4 class="event-card__title">${event.title}</h4>
                    <span class="event-card__type ${event.type}">${event.type}</span>
                </div>
                
                <div class="event-card__datetime">
                    📅 ${formatDate(event.date)} at ${event.time} • 📍 ${event.venue}
                </div>
                
                <div class="event-card__description">
                    ${event.description}
                </div>
                
                <div class="event-card__footer">
                    <div class="event-card__registration">
                        ${event.registrations}/${event.max_capacity} registered
                    </div>
                    ${countdown ? `<div class="event-card__countdown">${countdown}</div>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function getCountdown(eventDate) {
    const now = new Date();
    const diff = eventDate - now;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) {
        return `${days}d ${hours}h`;
    } else if (hours > 0) {
        return `${hours}h`;
    } else {
        return 'Starting soon';
    }
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
    });
}

function openEventModal(eventId) {
    const event = appData.events.find(e => e.id === eventId);
    if (!event) return;
    
    const modal = document.getElementById('event-modal');
    const title = document.getElementById('event-modal-title');
    const body = document.getElementById('event-modal-body');
    
    if (title) title.textContent = event.title;
    
    const isRegistered = registeredEvents.includes(eventId);
    const eventDate = new Date(`${event.date}T${event.time}`);
    const isUpcoming = eventDate > new Date();
    
    if (body) {
        body.innerHTML = `
            <div class="event-details">
                <p><strong>Date & Time:</strong> ${formatDate(event.date)} at ${event.time}</p>
                <p><strong>Venue:</strong> ${event.venue}</p>
                <p><strong>Type:</strong> ${event.type}</p>
                <p><strong>Description:</strong> ${event.description}</p>
                <p><strong>Registrations:</strong> ${event.registrations}/${event.max_capacity}</p>
                
                ${isUpcoming ? `
                    <button class="btn ${isRegistered ? 'btn--outline' : 'btn--primary'} btn--full-width" 
                            onclick="${isRegistered ? `unregisterEvent(${eventId})` : `registerEvent(${eventId})`}">
                        ${isRegistered ? 'Unregister' : 'Register Now'}
                    </button>
                ` : '<p class="status status--info">Event has ended</p>'}
            </div>
        `;
    }
    
    openModal('event-modal');
}

function registerEvent(eventId) {
    registeredEvents.push(eventId);
    localStorage.setItem('registeredEvents', JSON.stringify(registeredEvents));
    showNotification('Successfully registered for event!');
    closeModal(document.getElementById('event-modal'));
    
    // Update event registrations
    const event = appData.events.find(e => e.id === eventId);
    if (event) {
        event.registrations++;
        loadEventsData();
    }
}

function unregisterEvent(eventId) {
    registeredEvents = registeredEvents.filter(id => id !== eventId);
    localStorage.setItem('registeredEvents', JSON.stringify(registeredEvents));
    showNotification('Successfully unregistered from event!');
    closeModal(document.getElementById('event-modal'));
    
    // Update event registrations
    const event = appData.events.find(e => e.id === eventId);
    if (event) {
        event.registrations--;
        loadEventsData();
    }
}

function loadMentorsData() {
    const mentorsGrid = document.getElementById('mentors-grid');
    if (!mentorsGrid) return;
    
    mentorsGrid.innerHTML = appData.mentors.map(mentor => `
        <div class="mentor-card">
            <div class="mentor-card__header">
                <h4 class="mentor-card__name">${mentor.name}</h4>
                <div class="mentor-card__experience">${mentor.experience} experience</div>
            </div>
            
            <div class="mentor-card__rating">
                <div class="mentor-card__stars">⭐ ${mentor.rating}</div>
                <div>${mentor.mentees} mentees</div>
            </div>
            
            <div class="mentor-card__expertise">
                <div class="member-card__skills-title">Expertise</div>
                <div class="skill-tags">
                    ${mentor.expertise.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
            
            <div class="mentor-card__slots">
                <div class="mentor-card__slots-title">Available Slots</div>
                <div class="slot-tags">
                    ${mentor.available_slots.map(slot => `<span class="slot-tag">${slot}</span>`).join('')}
                </div>
            </div>
            
            <button class="btn btn--primary btn--full-width" onclick="bookMentor(${mentor.id})">
                Book Session
            </button>
        </div>
    `).join('');
}

function bookMentor(mentorId) {
    const mentor = appData.mentors.find(m => m.id === mentorId);
    if (mentor) {
        showNotification(`Booking request sent to ${mentor.name}!`);
    }
}

function loadAchievementsData() {
    const achievementsList = document.getElementById('achievements-list');
    if (!achievementsList) return;
    
    achievementsList.innerHTML = appData.achievements.map(achievement => `
        <div class="achievement-card">
            <div class="achievement-card__header">
                <h4 class="achievement-card__title">${achievement.title}</h4>
                <div class="achievement-card__date">${formatDate(achievement.date)}</div>
            </div>
            
            <div class="achievement-card__description">
                ${achievement.description}
            </div>
            
            <div class="achievement-card__participants">
                <strong>Participants:</strong> ${achievement.participants.join(', ')}
            </div>
            
            ${achievement.prize ? `<div class="achievement-card__prize"><strong>Prize:</strong> ${achievement.prize}</div>` : ''}
            ${achievement.impact ? `<div class="achievement-card__impact"><strong>Impact:</strong> ${achievement.impact}</div>` : ''}
        </div>
    `).join('');
}

function loadIdeasData() {
    const ideasGrid = document.getElementById('ideas-grid');
    if (!ideasGrid) return;
    
    const filteredIdeas = getFilteredIdeas();
    
    ideasGrid.innerHTML = filteredIdeas.map(idea => {
        const hasVoted = votedIdeas.includes(idea.id);
        
        return `
            <div class="idea-card">
                <div class="idea-card__header">
                    <h4 class="idea-card__title">${idea.title}</h4>
                    <span class="idea-card__status ${idea.status}">${idea.status}</span>
                </div>
                
                <div class="idea-card__description">
                    ${idea.description}
                </div>
                
                <div class="idea-card__tags">
                    <div class="tag-list">
                        ${idea.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                </div>
                
                <div class="idea-card__footer">
                    <div class="idea-card__voting">
                        <button class="vote-btn ${hasVoted ? 'voted' : ''}" 
                                onclick="voteIdea(${idea.id})"
                                ${hasVoted ? 'disabled' : ''}>
                            👍
                        </button>
                        <span class="vote-count">${idea.votes}</span>
                    </div>
                    
                    <div class="idea-card__members">
                        ${idea.members.length} member(s)
                    </div>
                    
                    <button class="btn btn--sm btn--outline" onclick="joinIdea(${idea.id})">
                        Join Team
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function getFilteredIdeas() {
    let filtered = [...appData.ideas];
    
    const statusFilter = document.getElementById('idea-status-filter');
    const sortFilter = document.getElementById('idea-sort');
    
    const statusValue = statusFilter ? statusFilter.value : '';
    const sortValue = sortFilter ? sortFilter.value : 'votes';
    
    if (statusValue) {
        filtered = filtered.filter(idea => idea.status === statusValue);
    }
    
    // Sort ideas
    if (sortValue === 'votes') {
        filtered.sort((a, b) => b.votes - a.votes);
    } else if (sortValue === 'date') {
        filtered.sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
    }
    
    return filtered;
}

function filterIdeas() {
    loadIdeasData();
}

function voteIdea(ideaId) {
    if (votedIdeas.includes(ideaId)) return;
    
    votedIdeas.push(ideaId);
    localStorage.setItem('votedIdeas', JSON.stringify(votedIdeas));
    
    // Update vote count
    const idea = appData.ideas.find(i => i.id === ideaId);
    if (idea) {
        idea.votes++;
        loadIdeasData();
        showNotification('Vote cast successfully!');
    }
}

function joinIdea(ideaId) {
    const idea = appData.ideas.find(i => i.id === ideaId);
    if (idea) {
        const userName = currentUser ? currentUser.name : 'Anonymous User';
        if (!idea.members.includes(userName)) {
            idea.members.push(userName);
            loadIdeasData();
        }
        showNotification(`Joined team for "${idea.title}"!`);
    }
}

function handleProfileSubmission(e) {
    e.preventDefault();
    
    const nameField = document.getElementById('profile-name');
    const skillsField = document.getElementById('profile-skills');
    const interestsField = document.getElementById('profile-interests');
    const yearField = document.getElementById('profile-year');
    const branchField = document.getElementById('profile-branch');
    
    if (!nameField || !skillsField || !interestsField || !yearField || !branchField) {
        showNotification('Form fields not found!', 'error');
        return;
    }
    
    const profile = {
        id: Date.now(),
        name: nameField.value,
        skills: skillsField.value.split(',').map(s => s.trim()).filter(s => s),
        interests: interestsField.value.split(',').map(s => s.trim()).filter(s => s),
        year: yearField.value,
        branch: branchField.value,
        available: true,
        projects_completed: 0
    };
    
    // Save to localStorage
    localStorage.setItem('userProfile', JSON.stringify(profile));
    currentUser = profile;
    
    // Add to app data
    appData.users.push(profile);
    
    closeModal(document.getElementById('profile-modal'));
    showNotification('Profile created successfully!');
    loadMembersData();
    
    // Reset form
    e.target.reset();
}

function handleIdeaSubmission(e) {
    e.preventDefault();
    
    const titleField = document.getElementById('idea-title');
    const descriptionField = document.getElementById('idea-description');
    const tagsField = document.getElementById('idea-tags');
    
    if (!titleField || !descriptionField || !tagsField) {
        showNotification('Form fields not found!', 'error');
        return;
    }
    
    const idea = {
        id: Date.now(),
        title: titleField.value,
        description: descriptionField.value,
        author: currentUser ? currentUser.name : 'Anonymous',
        votes: 0,
        status: 'idea',
        members: [currentUser ? currentUser.name : 'Anonymous'],
        created_date: new Date().toISOString().split('T')[0],
        tags: tagsField.value.split(',').map(s => s.trim()).filter(s => s)
    };
    
    // Add to app data
    appData.ideas.push(idea);
    
    closeModal(document.getElementById('idea-modal'));
    showNotification('Idea submitted successfully!');
    loadIdeasData();
    
    // Reset form
    e.target.reset();
}

// Update countdown timers every minute
setInterval(() => {
    loadEventsData();
}, 60000);