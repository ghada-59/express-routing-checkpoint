const express = require('express');
const path = require('node:path');
const { workingHoursMiddleware } = require('./middleware/workingHours');

const app = express();
const PORT = process.env.PORT || 3000;
const viewsDirectory = path.join(__dirname, 'views');
const publicDirectory = path.join(__dirname, 'public');

// Serve CSS and other static files.
// This must be before the working-hours middleware so that the blocked page
// can still load its stylesheet outside working hours.
app.use(express.static(publicDirectory));

// Custom middleware: allow pages only Monday-Friday, 09:00-17:00 (Tunisia time).
app.use(workingHoursMiddleware);

// Home page
app.get('/', (req, res) => {
  res.sendFile(path.join(viewsDirectory, 'index.html'));
});

// Our Services page
app.get('/services', (req, res) => {
  res.sendFile(path.join(viewsDirectory, 'services.html'));
});

// Contact Us page
app.get('/contact', (req, res) => {
  res.sendFile(path.join(viewsDirectory, 'contact.html'));
});

// Custom 404 page
app.use((req, res) => {
  res.status(404).sendFile(path.join(viewsDirectory, '404.html'));
});

// Start the server only when this file is executed directly.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log('Working hours: Monday to Friday, 09:00-17:00 (Africa/Tunis).');
  });
}

module.exports = app;
