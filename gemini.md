# Full Stack Health Check Application

A simple full-stack web application featuring a Node.js backend with Express and SQLite, paired with a React frontend using Bootstrap and FontAwesome. This project has been enhanced with a full-featured dark mode and a paginated view for health check summaries.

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
│   │   ├── components/
│   │   │   ├── HealthCheck.js
│   │   │   ├── HealthCheckSummary.js
│   │   │   ├── Items.js
│   │   │   ├── Modal.js
│   │   │   └── ThemeToggler.js
│   │   └── context/
│   │       └── ThemeContext.js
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
| GET    | `/api/healthcheck/summary` | Returns a paginated summary of all health checks. Use `?page=X&limit=Y` query parameters. |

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

- **Theming**: Full-featured, persistent light/dark mode.
- **Pagination**: Paginated view for the health check summary.
- **Responsive Design**: Adapts to different screen sizes with Bootstrap.
- **Real-time API Communication**: Fetches and displays data from the backend.
- **Routing**: Uses React Router for navigation.
- **Enhanced UI**: FontAwesome icons and improved contrast for better user experience.

## 🎨 Theming & UI

The application includes a robust theming system that allows users to switch between a light and a dark mode. The selected theme is persisted in the browser's local storage.

- **ThemeContext**: A React context (`src/context/ThemeContext.js`) manages the current theme state.
- **CSS Variables**: The theme is implemented using CSS variables for easy customization. Styles for both themes are defined in `src/index.css`.
- **Theme Toggler**: A simple toggle switch component (`src/components/ThemeToggler.js`) allows users to change the theme.
- **Improved UX**: The light theme has been softened from a stark white to a more pleasant off-white background for better readability.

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
