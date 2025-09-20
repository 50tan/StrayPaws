# StrayPaws - NGO QR Dog Tracking & Community Platform

A comprehensive community platform for street dog welfare, featuring QR collar tracking, incident reporting, adoption services, volunteer management, and donation campaigns.

## Features

### 🐕 QR Collar Tracking
- Unique QR codes for each street dog
- Detailed health records and vaccination history
- Medical notes and checkup tracking
- Real-time location and status updates

### 🚨 Incident Reporting
- Anonymous or identified incident reporting
- Severity-based alert system
- Automatic notifications to rescue teams
- Photo upload and geolocation support

### 🗺️ Interactive Heatmap
- Real-time incident density visualization
- Filter by time, type, and severity
- Feeding centre and resource mapping
- Hotspot identification for targeted interventions

### ❤️ Adoption Portal
- Browse adoptable dogs with detailed profiles
- Application workflow with home visit scheduling
- Admin dashboard for application management
- Success story tracking

### 💰 Donation Campaigns
- Multi-tier donation system with impact tracking
- Campaign-specific fundraising goals
- Stripe, PayPal, and UPI payment integration
- Tax receipt generation and donor dashboard

### 👥 Volunteer Management
- Skill-based volunteer matching
- Task assignment and scheduling
- Training material access
- Volunteer certification tracking

### 🏥 Medical Tracking
- Vaccination schedule reminders
- Sterilization tracking
- Medical history timeline
- Automated follow-up notifications

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS with custom design system
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **Maps**: Google Maps / Mapbox integration
- **Payments**: Stripe for donations
- **PWA**: Service worker for offline functionality

## Design System

### Colors
- **Primary**: Puppy-bone beige (#FFF6ED)
- **Accent 1**: Warm teal (#38B2AC)
- **Accent 2**: Soft coral (#FF7B7B)
- **Neutral**: Gentle grey (#F4F4F6)
- **Text**: Dark slate (#2D3748)

### Typography
- **UI Font**: Inter
- **Display Font**: Poppins
- **Spacing**: 8px grid system
- **Borders**: 20-30px border radius for playful feel

### Animations
- Wagging tail loading animations
- Bouncing paw button interactions
- Smooth card hover transitions
- Micro-interactions for user feedback

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Supabase account
- Google Maps API key (optional)
- Stripe account for payments (optional)

### Installation

1. **Clone and install dependencies**
```bash
git clone <repository-url>
cd straypaws
npm install
```

2. **Set up Supabase**
   - Click "Connect to Supabase" in the top right of Bolt
   - Or manually create a new Supabase project
   - Run the migration files in `/supabase/migrations`

3. **Configure environment variables**
```bash
cp .env.example .env
# Fill in your Supabase credentials and API keys
```

4. **Start development server**
```bash
npm run dev
```

### Database Setup

The database schema includes:
- **Dogs**: QR tracking, medical records, adoption status
- **Incidents**: Community reporting with geolocation
- **Feeding Centres**: Resource mapping and management
- **Donations**: Campaign tracking and donor records
- **Volunteers**: Skill matching and task assignment
- **Adoption Applications**: Complete adoption workflow

Run the migration files in order to set up the database schema and seed data.

## Usage

### For Community Members
1. **Scan QR codes** on dog collars to view health records
2. **Report incidents** with photos and location
3. **Browse adoptable dogs** and submit applications
4. **Donate to campaigns** with impact tracking
5. **Sign up as volunteer** based on skills and availability

### For NGO Administrators
1. **Manage dog records** and medical history
2. **Process incident reports** and coordinate responses
3. **Review adoption applications** and schedule home visits
4. **Track donation campaigns** and generate reports
5. **Coordinate volunteer activities** and assign tasks

### QR Collar System
- Each collar has format: `STRAY-XXXX`
- QR codes link to: `https://your-domain.com/dog/{dogId}`
- Print-ready collar templates available
- CSV import/export for bulk management

## API Endpoints

### Public APIs
```
GET /api/dogs?bbox=&status=&adoptable=    # List dogs
GET /api/dogs/:id                         # Dog details
POST /api/incidents                       # Report incident
GET /api/feeding-centres                  # List centres
POST /api/adoption-applications           # Submit application
POST /api/volunteers                      # Volunteer signup
```

### Admin APIs
```
POST /api/dogs                           # Create dog record
POST /api/qr/generate                    # Generate QR codes
PATCH /api/incidents/:id                 # Update incident status
GET /api/reports/hotspots               # Hotspot analytics
```

## Deployment

The application is optimized for deployment on:
- **Vercel** (recommended)
- **Netlify**
- **Railway**
- **Any static host** with API support

### Production Checklist
- [ ] Set up Supabase production database
- [ ] Configure environment variables
- [ ] Set up Stripe webhooks for donations
- [ ] Configure Google Maps API restrictions
- [ ] Enable PWA service worker
- [ ] Set up monitoring and analytics

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Submit a pull request

### Development Guidelines
- Follow the established design system
- Write accessible React components
- Include proper TypeScript types
- Add appropriate animations and micro-interactions
- Test on mobile devices
- Follow the coding requirements for file organization

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions:
- **Email**: pawpatrolngo@gmail.com
- **Emergency**: +91-7702803066
- **Documentation**: [docs.straypaws.org](https://docs.straypaws.org)

## Acknowledgments

- **Pexels**: Stock photos for dog profiles
- **Lucide React**: Beautiful icons
- **Tailwind CSS**: Utility-first styling
- **Supabase**: Backend infrastructure
- **Street Dog NGOs**: Inspiration and requirements

---

*Made with ❤️ for street dogs worldwide*