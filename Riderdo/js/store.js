const Store = {
    state: {
        user: null, // { id, name, phone, city, verified }
        routes: [], // Array of route objects
        connections: [], // Array of connection objects
        matches: [] // Temporary storage for matches
    },

    init() {
        // Load from localStorage if available
        const savedUser = localStorage.getItem('riderdo_user');
        if (savedUser) {
            this.state.user = JSON.parse(savedUser);
        }
        
        const savedRoutes = localStorage.getItem('riderdo_routes');
        if (savedRoutes) {
            this.state.routes = JSON.parse(savedRoutes);
        }
    },

    login(phone) {
        // Simulate login
        this.state.user = {
            id: 'u_' + Date.now(),
            phone: phone,
            name: '',
            city: '',
            verified: false
        };
        this.saveUser();
        return Promise.resolve(this.state.user);
    },

    updateProfile(data) {
        this.state.user = { ...this.state.user, ...data };
        this.saveUser();
        return Promise.resolve(this.state.user);
    },

    logout() {
        this.state.user = null;
        localStorage.removeItem('riderdo_user');
        window.location.hash = '#';
    },

    addRoute(route) {
        const newRoute = {
            id: 'r_' + Date.now(),
            ...route,
            active: true
        };
        this.state.routes.push(newRoute);
        this.saveRoutes();
        return Promise.resolve(newRoute);
    },

    findMatches(routeId) {
        // Simulate finding matches
        // In a real app, this would query the backend
        // Here we generate mock matches
        const mockMatches = [
            {
                id: 'm_1',
                name: 'A...',
                matchScore: 95,
                timeOverlap: 'Exact Match',
                routeOverlap: '90%',
                verified: true,
                gender: 'Male'
            },
            {
                id: 'm_2',
                name: 'S...',
                matchScore: 88,
                timeOverlap: '+/- 10 mins',
                routeOverlap: '85%',
                verified: true,
                gender: 'Female'
            },
            {
                id: 'm_3',
                name: 'R...',
                matchScore: 75,
                timeOverlap: '+/- 20 mins',
                routeOverlap: '70%',
                verified: false,
                gender: 'Male'
            }
        ];
        
        this.state.matches = mockMatches;
        return Promise.resolve(mockMatches);
    },

    connect(matchId) {
        const connection = {
            id: 'c_' + Date.now(),
            matchId: matchId,
            status: 'PENDING', // PENDING -> ACCEPTED -> PAID
            timestamp: new Date().toISOString()
        };
        this.state.connections.push(connection);
        return Promise.resolve(connection);
    },

    unlockContact(connectionId) {
        const conn = this.state.connections.find(c => c.id === connectionId);
        if (conn) {
            conn.status = 'PAID';
            return Promise.resolve(conn);
        }
        return Promise.reject('Connection not found');
    },

    // Helpers
    saveUser() {
        localStorage.setItem('riderdo_user', JSON.stringify(this.state.user));
    },
    
    saveRoutes() {
        localStorage.setItem('riderdo_routes', JSON.stringify(this.state.routes));
    }
};

// Initialize store on load
Store.init();
