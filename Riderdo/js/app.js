const App = {
    init() {
        this.router();
        window.addEventListener('hashchange', () => this.router());
    },

    router() {
        const hash = window.location.hash || '#';
        const appDiv = document.getElementById('app');

        // Basic Route Guard
        if (hash !== '#' && hash !== '#login' && hash !== '#verify' && !Store.state.user) {
            window.location.hash = '#login';
            return;
        }

        switch (hash) {
            case '#':
                appDiv.innerHTML = Components.LandingPage();
                break;
            case '#login':
                appDiv.innerHTML = Components.LoginPage();
                break;
            case '#profile':
                appDiv.innerHTML = Components.ProfilePage();
                break;
            case '#dashboard':
                appDiv.innerHTML = Components.DashboardPage();
                break;
            case '#add-route':
                appDiv.innerHTML = Components.AddRoutePage();
                this.initMap(); // Initialize map after render
                break;
            case '#matches':
                appDiv.innerHTML = Components.MatchesPage();
                break;
            case '#payment':
                appDiv.innerHTML = Components.PaymentPage();
                break;
            case '#chat':
                appDiv.innerHTML = Components.ChatPage();
                break;
            default:
                appDiv.innerHTML = Components.LandingPage();
        }

        // Re-attach event listeners after render
        this.attachListeners();
    },

    initMap() {
        // Leaflet map initialization
        setTimeout(() => {
            if (document.getElementById('map')) {
                const map = L.map('map').setView([12.9716, 77.5946], 13); // Default to Bangalore
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '&copy; OpenStreetMap contributors'
                }).addTo(map);

                // Click to add marker logic would go here
            }
        }, 100);
    },

    attachListeners() {
        // Helper to attach events to dynamically created elements
        document.querySelectorAll('[data-action]').forEach(btn => {
            btn.onclick = (e) => {
                const action = e.target.dataset.action;
                this.handleAction(action, e.target.dataset);
            };
        });
    },

    handleAction(action, data) {
        console.log('Action:', action, data);
        switch (action) {
            case 'login':
                const phone = document.getElementById('phone').value;
                if (phone) {
                    Store.login(phone).then(() => window.location.hash = '#profile');
                }
                break;
            case 'save-profile':
                const name = document.getElementById('name').value;
                const city = document.getElementById('city').value;
                Store.updateProfile({ name, city }).then(() => window.location.hash = '#dashboard');
                break;
            case 'find-matches':
                Store.findMatches().then(() => window.location.hash = '#matches');
                break;
            case 'connect':
                Store.connect(data.id).then(() => window.location.hash = '#payment');
                break;
            case 'pay':
                // Simulate payment delay
                const btn = document.querySelector('[data-action="pay"]');
                btn.innerText = 'Processing...';
                setTimeout(() => {
                    window.location.hash = '#chat';
                }, 2000);
                break;
            case 'logout':
                Store.logout();
                break;
        }
    }
};

// Wait for DOM
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
