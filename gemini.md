# Full Stack Health Check Application

A simple full-stack web application featuring a Node.js backend with Express and SQLite, paired with a React frontend using Bootstrap and FontAwesome.

## 🏗️ Project Structure

```
project-root/
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── database.db (auto-generated)
│   └── routes/
│       └── healthcheck.js
├── frontend/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── index.css
│   │   └── components/
│   │       ├── HealthCheck.js
│   │       └── HealthCheckSummary.js
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install express sqlite3 cors dotenv
```

3. Start the backend server:

```bash
npm start
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install react react-dom bootstrap @fortawesome/fontawesome-free react-router-dom
```

3. Start the frontend development server:

```bash
npm start
```

Frontend will run on `http://localhost:3000`

## 🔧 Backend Configuration

### Dependencies

- **express**: Web framework for Node.js
- **sqlite3**: SQLite database driver
- **cors**: Cross-Origin Resource Sharing middleware
- **dotenv**: Environment variable loader

### API Endpoints

| Method | Endpoint           | Description                       |
| ------ | ------------------ | --------------------------------- |
| GET    | `/api/healthcheck` | Returns application health status |
| GET    | `/api/healthcheck/summary` | Returns a summary of all health checks |

### Database Schema

The SQLite database includes a simple health check log table:

```sql
CREATE TABLE health_checks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    status TEXT NOT NULL,
    message TEXT
);
```

## 🎨 Frontend Configuration

### Dependencies

- **react**: JavaScript library for user interfaces
- **react-dom**: React DOM renderer
- **bootstrap**: CSS framework for responsive design
- **@fortawesome/fontawesome-free**: Icon library

### Features

- Responsive design with Bootstrap
- FontAwesome icons for enhanced UI
- Health check status display
- Real-time API communication
- Routing with React Router

## 📝 Environment Variables

Create a `.env` file in the backend directory:

```env
PORT=5000
NODE_ENV=development
DB_PATH=./database.db
```

## 🔍 Health Check Route Details

The health check endpoint provides:

- Server status
- Database connection status
- Timestamp of the check
- System uptime
- Memory usage statistics

Example response:

```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "database": "connected",
  "uptime": "2h 15m 30s",
  "memory": {
    "used": "45.2 MB",
    "free": "78.8 MB"
  }
}
```

## 🧪 Testing

### Backend Testing

```bash
cd backend
curl http://localhost:5000/api/healthcheck
```

### Frontend Testing

Open `http://localhost:3000` in your browser to view the React application.

## 📦 Production Build

### Backend Production

```bash
cd backend
npm run build
npm run start:prod
```

### Frontend Production

```bash
cd frontend
npm run build
```

## 🔒 Security Considerations

- CORS configuration for frontend-backend communication
- Environment variables for sensitive data
- Input validation on API endpoints
- SQLite database file permissions
- Production-ready error handling

## 📊 Performance Features

- SQLite for lightweight, serverless database
- Express middleware optimization
- React component optimization
- Bootstrap for efficient CSS delivery
- FontAwesome icon optimization

## 🛠️ Development Tools

### Recommended VS Code Extensions

- ES7+ React/Redux/React-Native snippets
- SQLite Viewer
- Thunder Client (API testing)
- Prettier - Code formatter

### Debugging

- Backend: Use `node --inspect server.js`
- Frontend: React DevTools browser extension
- Database: SQLite browser tools

## 📋 Common Commands

```bash
# Install all dependencies (run from project root)
npm run install:all

# Start both servers concurrently
npm run dev

# Build for production
npm run build:all

# Run tests
npm run test:all
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Troubleshooting

### Common Issues

**Port 5000 already in use:**

```bash
lsof -ti:5000 | xargs kill -9
```

**SQLite database locked:**

- Ensure proper database connection closing
- Check file permissions

**CORS errors:**

- Verify backend CORS configuration
- Check frontend API base URL

**Bootstrap not loading:**

- Verify Bootstrap import in src/index.js
- Check console for CSS loading errors

## 📞 Support

For issues and questions:

- Check the troubleshooting section
- Review console logs for errors
- Ensure all dependencies are installed
- Verify environment variables are set correctly
