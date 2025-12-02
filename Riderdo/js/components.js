const Components = {
    Navbar() {
        const user = Store.state.user;
        return `
            <nav class="navbar">
                <div class="container nav-content">
                    <a href="#" class="logo">Riderdo</a>
                    <div class="nav-links">
                        ${user ?
                `<a href="#dashboard" class="btn">Dashboard</a>
                             <a href="#" data-action="logout" style="margin-left: 10px; color: var(--color-secondary);">Logout</a>` :
                `<a href="#login" class="btn btn-primary">Login</a>`
            }
                    </div>
                </div>
            </nav>
            <div style="height: 80px;"></div> <!-- Spacer -->
        `;
    },

    LandingPage() {
        return `
            ${this.Navbar()}
            <header class="container mt-2 animate-fade-in">
                <div class="glass-card text-center" style="padding: 60px 20px;">
                    <h1 style="color: var(--color-primary);">Find Your Commute Match</h1>
                    <p style="font-size: 1.2rem; color: var(--color-secondary); max-width: 600px; margin: 0 auto 30px;">
                        Connect with bike riders on your route. Save time, ride together, and build your community.
                    </p>
                    <a href="#login" class="btn btn-primary" style="font-size: 1.2rem; padding: 15px 40px;">Find a Match</a>
                    
                    <div class="mt-2" style="display: flex; justify-content: center; gap: 20px; flex-wrap: wrap;">
                        <div style="flex: 1; min-width: 200px;">
                            <i class="fas fa-route fa-2x" style="color: var(--color-primary); margin-bottom: 10px;"></i>
                            <h3>Set Route</h3>
                            <p style="font-size: 0.9rem; color: var(--color-secondary);">Enter your daily start and end points.</p>
                        </div>
                        <div style="flex: 1; min-width: 200px;">
                            <i class="fas fa-users fa-2x" style="color: var(--color-primary); margin-bottom: 10px;"></i>
                            <h3>Find Match</h3>
                            <p style="font-size: 0.9rem; color: var(--color-secondary);">Discover others with similar timing.</p>
                        </div>
                        <div style="flex: 1; min-width: 200px;">
                            <i class="fas fa-handshake fa-2x" style="color: var(--color-primary); margin-bottom: 10px;"></i>
                            <h3>Connect</h3>
                            <p style="font-size: 0.9rem; color: var(--color-secondary);">Coordinate securely and ride.</p>
                        </div>
                    </div>
                </div>
                
                <div class="text-center mt-2 mb-1">
                    <p style="font-size: 0.8rem; color: var(--color-secondary); opacity: 0.7;">
                        <i class="fas fa-info-circle"></i> 
                        Riderdo is a connection platform only. We do not provide transport services.
                    </p>
                </div>
            </header>
        `;
    },

    LoginPage() {
        return `
            ${this.Navbar()}
            <div class="container mt-2" style="max-width: 400px;">
                <div class="glass-card animate-fade-in">
                    <h2 class="text-center">Welcome Back</h2>
                    <p class="text-center mb-1" style="color: var(--color-secondary);">Enter your phone number to continue</p>
                    
                    <div class="form-group">
                        <label>Phone Number</label>
                        <input type="tel" id="phone" placeholder="+91 98765 43210">
                    </div>
                    
                    <button class="btn btn-primary w-full" data-action="login">Get OTP</button>
                    
                    <p class="text-center mt-1" style="font-size: 0.8rem; color: var(--color-secondary);">
                        By continuing, you agree to our Terms & Privacy Policy.
                    </p>
                </div>
            </div>
        `;
    },

    ProfilePage() {
        return `
            ${this.Navbar()}
            <div class="container mt-2" style="max-width: 500px;">
                <div class="glass-card animate-fade-in">
                    <h2>Complete Profile</h2>
                    
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" id="name" placeholder="John Doe">
                    </div>
                    
                    <div class="form-group">
                        <label>City</label>
                        <select id="city">
                            <option value="Bangalore">Bangalore</option>
                            <option value="Mumbai">Mumbai</option>
                            <option value="Delhi">Delhi</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>I travel by</label>
                        <select id="bike-type">
                            <option value="own_bike">My Own Bike</option>
                            <option value="looking">Looking for a ride</option>
                        </select>
                    </div>
                    
                    <button class="btn btn-primary w-full" data-action="save-profile">Save & Continue</button>
                </div>
            </div>
        `;
    },

    DashboardPage() {
        const user = Store.state.user;
        const routes = Store.state.routes;

        return `
            ${this.Navbar()}
            <div class="container mt-1">
                <div class="flex justify-between items-center mb-1">
                    <h2>Hello, ${user ? user.name : 'Rider'}</h2>
                    <a href="#add-route" class="btn btn-primary"><i class="fas fa-plus"></i> Add Route</a>
                </div>
                
                ${routes.length === 0 ? `
                    <div class="glass-card text-center" style="padding: 40px;">
                        <i class="fas fa-map-marked-alt fa-3x" style="color: var(--color-secondary); margin-bottom: 20px;"></i>
                        <h3>No Active Routes</h3>
                        <p style="color: var(--color-secondary); margin-bottom: 20px;">Add your daily commute route to start finding matches.</p>
                        <a href="#add-route" class="btn">Create Route</a>
                    </div>
                ` : `
                    <div class="grid" style="display: grid; gap: 20px;">
                        ${routes.map(r => `
                            <div class="glass-card">
                                <div class="flex justify-between">
                                    <h3>${r.name || 'Commute Route'}</h3>
                                    <span style="color: var(--color-primary);">Active</span>
                                </div>
                                <p style="color: var(--color-secondary);"><i class="fas fa-clock"></i> ${r.timeStart} - ${r.timeEnd}</p>
                                <div class="mt-1">
                                    <button class="btn btn-primary w-full" data-action="find-matches" data-id="${r.id}">Find Matches</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `}
            </div>
        `;
    },

    AddRoutePage() {
        return `
            ${this.Navbar()}
            <div class="container mt-1" style="max-width: 600px;">
                <div class="glass-card animate-fade-in">
                    <h2>Add New Route</h2>
                    
                    <div id="map"></div>
                    <p style="font-size: 0.8rem; color: var(--color-secondary); margin-bottom: 1rem;">* Tap on map to select approximate Start and End points.</p>
                    
                    <div class="form-group">
                        <label>Start Time Window</label>
                        <div class="flex gap-1">
                            <input type="time" id="start-time">
                            <input type="time" id="end-time">
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label>Frequency</label>
                        <select id="frequency">
                            <option value="daily">Daily Commute (Mon-Fri)</option>
                            <option value="once">One Time</option>
                        </select>
                    </div>
                    
                    <button class="btn btn-primary w-full" onclick="Store.addRoute({name: 'New Route', timeStart: '09:00', timeEnd: '10:00'}).then(() => window.location.hash = '#dashboard')">Save Route</button>
                </div>
            </div>
        `;
    },

    MatchesPage() {
        const matches = Store.state.matches;
        return `
            ${this.Navbar()}
            <div class="container mt-1">
                <h2 class="mb-1">Potential Matches</h2>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px;">
                    ${matches.map(m => `
                        <div class="glass-card animate-fade-in">
                            <div class="flex items-center gap-1 mb-1">
                                <div style="width: 60px; height: 60px; background: #333; border-radius: 50%; filter: blur(4px);"></div>
                                <div>
                                    <h3>${m.name}</h3>
                                    <span style="font-size: 0.8rem; background: rgba(100,255,218,0.1); color: var(--color-primary); padding: 2px 8px; border-radius: 10px;">
                                        ${m.matchScore}% Match
                                    </span>
                                </div>
                            </div>
                            
                            <div style="margin-bottom: 15px;">
                                <p style="color: var(--color-secondary);"><i class="fas fa-route"></i> Route Overlap: <span style="color: white;">${m.routeOverlap}</span></p>
                                <p style="color: var(--color-secondary);"><i class="fas fa-clock"></i> Time: <span style="color: white;">${m.timeOverlap}</span></p>
                            </div>
                            
                            <button class="btn btn-primary w-full" data-action="connect" data-id="${m.id}">Connect</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    PaymentPage() {
        return `
            ${this.Navbar()}
            <div class="container mt-2" style="max-width: 500px;">
                <div class="glass-card animate-fade-in text-center">
                    <i class="fas fa-lock fa-3x" style="color: var(--color-primary); margin-bottom: 20px;"></i>
                    <h2>Unlock Connection</h2>
                    <p style="color: var(--color-secondary); margin-bottom: 30px;">
                        Pay a small platform fee to unlock contact details and chat.
                    </p>
                    
                    <div style="background: rgba(255,255,255,0.05); padding: 20px; border-radius: 8px; margin-bottom: 20px; text-align: left;">
                        <div class="flex justify-between mb-1">
                            <span>Platform Fee</span>
                            <span>₹ 19.00</span>
                        </div>
                        <div class="flex justify-between" style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 10px;">
                            <strong>Total</strong>
                            <strong style="color: var(--color-primary);">₹ 19.00</strong>
                        </div>
                    </div>
                    
                    <div style="margin-bottom: 20px; text-align: left; font-size: 0.8rem; color: var(--color-secondary);">
                        <input type="checkbox" id="legal-check" checked>
                        <label for="legal-check">I understand Riderdo does not provide transport. I am paying for coordination access only.</label>
                    </div>
                    
                    <button class="btn btn-primary w-full" data-action="pay">Pay & Unlock</button>
                </div>
            </div>
        `;
    },

    ChatPage() {
        return `
            ${this.Navbar()}
            <div class="container mt-1" style="max-width: 600px;">
                <div class="glass-card animate-fade-in" style="height: 80vh; display: flex; flex-direction: column;">
                    <div style="border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 15px; margin-bottom: 15px;">
                        <div class="flex justify-between items-center">
                            <h3>Connected User</h3>
                            <a href="tel:+919876543210" class="btn" style="padding: 5px 10px; font-size: 0.8rem;"><i class="fas fa-phone"></i> Call</a>
                        </div>
                        <div style="background: rgba(255,107,107,0.1); color: #ff6b6b; padding: 10px; border-radius: 4px; font-size: 0.8rem; margin-top: 10px;">
                            <i class="fas fa-exclamation-triangle"></i> 
                            <strong>Safety Warning:</strong> You are coordinating independently. Share your live location with a trusted contact, not the app.
                        </div>
                    </div>
                    
                    <div style="flex: 1; overflow-y: auto; padding: 10px;">
                        <div style="margin-bottom: 15px;">
                            <div style="background: rgba(255,255,255,0.1); padding: 10px; border-radius: 8px; display: inline-block; max-width: 80%;">
                                Hi! I saw we have a similar route.
                            </div>
                            <div style="font-size: 0.7rem; color: var(--color-secondary); margin-top: 5px;">10:30 AM</div>
                        </div>
                        
                        <div style="margin-bottom: 15px; text-align: right;">
                            <div style="background: var(--color-primary); color: var(--color-bg); padding: 10px; border-radius: 8px; display: inline-block; max-width: 80%;">
                                Hey! Yes, I leave around 9 AM usually.
                            </div>
                            <div style="font-size: 0.7rem; color: var(--color-secondary); margin-top: 5px;">10:32 AM</div>
                        </div>
                    </div>
                    
                    <div class="flex gap-1" style="margin-top: 15px;">
                        <input type="text" placeholder="Type a message..." style="margin-bottom: 0;">
                        <button class="btn btn-primary"><i class="fas fa-paper-plane"></i></button>
                    </div>
                </div>
            </div>
        `;
    }
};
