# Alertix - Patient Health Dashboard

A comprehensive web-based patient health management dashboard with medicine reminders, diet tracking, emergency alerts, and analytics.

## Features

✅ **Medicine Reminders** - Schedule medicines with automatic time tracking
✅ **Diet Management** - Track daily food intake and maintain healthy streaks
✅ **Emergency SOS** - One-click emergency alert system to contact guardians
✅ **Calendar Tracking** - Visual calendar to track healthy days
✅ **Analytics Dashboard** - Medicine adherence and sugar level analytics
✅ **Guardian Notifications** - Alert designated emergency contacts
✅ **Responsive UI** - Works on desktop, tablet, and mobile devices

## Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript, Chart.js
- **Backend**: Node.js, Express.js
- **Database**: In-memory (can be upgraded to MongoDB/PostgreSQL)
- **Deployment**: Railway, Render, Heroku, or any Node.js hosting

## Installation

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/karthikeyakondapi/ALERTMED.git
cd ALERTMED/alertix-app
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Start the server:
```bash
npm start
```

5. Open your browser and navigate to:
```
http://localhost:3000
```

## Deployment

### Option 1: Railway (Recommended)

1. Go to [railway.app](https://railway.app)
2. Sign in with GitHub
3. Create new project from ALERTMED repository
4. Railway auto-detects Node.js app
5. Set environment variables in Railway dashboard
6. Deploy automatically - get live URL

### Option 2: Render

1. Go to [render.com](https://render.com)
2. Create new Web Service
3. Connect ALERTMED GitHub repo
4. Build command: `npm install`
5. Start command: `npm start`
6. Deploy

### Option 3: Heroku

```bash
heroku login
heroku create your-app-name
git push heroku main
heroku open
```

### Option 4: Azure App Service

```bash
az webapp up --name alertix-app --resource-group myResourceGroup
```

## API Endpoints

### Medicines
- `GET /api/medicines` - Get all medicines
- `POST /api/medicines/:id/status` - Update medicine status (taken/missed)

### Alerts
- `POST /api/sos` - Trigger SOS emergency
- `GET /api/alerts` - Get all alerts
- `POST /api/alerts/:index/read` - Mark alert as read

### Meals
- `POST /api/meals` - Log meal with sugar level
- `GET /api/stats` - Get analytics data

## Environment Variables

```
PORT=3000                    # Server port (default: 3000)
NODE_ENV=production          # Environment (development/production)
TWILIO_ACCOUNT_SID=xxxx      # Twilio account (optional)
TWILIO_AUTH_TOKEN=xxxx       # Twilio token (optional)
TWILIO_PHONE_NUMBER=+1xxxx   # Twilio phone (optional)
```

## Project Structure

```
alertix-app/
├── server.js              # Express server
├── public/
│   └── index.html        # Main dashboard UI
├── package.json          # Dependencies
├── .env.example          # Environment template
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

## Features Walkthrough

### Medicine Reminders Section
- Add new medicines with name and time
- View all medicines scheduled for today
- Mark medicines as taken or missed
- Automatic timeline view of all scheduled medicines

### Emergency System
- One-click SOS button for emergencies
- Automatically contacts guardians (Sudha and Ravi)
- Sends location and vitals to backend
- Flashing alert modal until canceled

### Diet Tracking
- Log daily meals (breakfast, lunch, dinner)
- Track healthy day streaks
- Meal photo analysis (integrated UI)
- Sugar level estimation

### Analytics
- Medicine adherence percentage chart
- High-sugar meals tracking
- 7-day performance overview
- Monthly streak visualization

## User Roles

### Primary Guardian (Sudha)
- Phone: +91 8019597321
- Location: Guntur
- Role: Receives emergency alerts

### Secondary Guardian (Ravi)
- Phone: +91 9398085731
- Location: Amaravati
- Role: Backup emergency contact

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Future Enhancements

- [ ] Connect to real database (MongoDB/PostgreSQL)
- [ ] User authentication & login
- [ ] Actual SMS/Call integration via Twilio
- [ ] AI-powered meal nutrition analysis
- [ ] Doctor appointment scheduling
- [ ] Prescription management
- [ ] Push notifications
- [ ] Multi-language support

## License

ISC

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss proposed changes.

## Support

For issues or questions, please create an issue in the GitHub repository.

---

**Deployed at**: [Visit Live App](https://alertmed-app.com) *(Update with actual URL after deployment)*
