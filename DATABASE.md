# Database Setup - Good API

## 🗄️ MongoDB Setup Complete

Your MongoDB database has been successfully set up and configured for the good-api project.

### What's Configured

- **Database**: `goodapi`
- **Collection**: `contacts` with validation schema
- **Connection**: `mongodb://localhost:27017/goodapi`

### Database Schema

The `contacts` collection includes:

- `name` (string, required)
- `email` (string, required, email validation)
- `message` (string, required)
- `createdAt` (date, auto-generated)

### Indexes Created

1. Email index for faster lookups
2. CreatedAt index for efficient sorting

### Quick Commands

```bash
# Start MongoDB service
brew services start mongodb/brew/mongodb-community

# Stop MongoDB service
brew services stop mongodb/brew/mongodb-community

# Check database status
npm run db:check

# Connect to database directly
mongosh goodapi
```

### Environment Variables

Make sure your `.env` file contains:

```env
MONGODB_URI=mongodb://localhost:27017/goodapi
PORT=3000
```

### Testing the Database

1. Start your server: `npm run dev`
2. Test the API:
   ```bash
   curl -X POST http://localhost:3000/contact \
     -H "Content-Type: application/json" \
     -d '{"name": "Test", "email": "test@example.com", "message": "Hello!"}'
   ```
3. View all contacts: `curl http://localhost:3000/contacts`

### Database Management

- Use MongoDB Compass for GUI management
- Use `mongosh goodapi` for command-line access
- Run `node scripts/db-check.js` to verify database status

### Backup & Restore

```bash
# Backup
mongodump --db goodapi --out ./backup

# Restore
mongorestore --db goodapi ./backup/goodapi
```
