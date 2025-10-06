const express = require('express');
const connectDB = require('./config/db');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = 5000;
connectDB();
app.use(express.json());
app.use('/api/books', bookRoutes);
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});