
src/app.js
app.use('/api/movies', movieRoutes);
app.use((req, res, next) => {
res.status(404).json({ success: false, error: 'Route not found' });
});
app.use(errorHandler);
const PORT = process.env.PORT || 5000;
mongoose
.connect(process.env.MONGODB_URI)
.then(() => {
console.log('Connected to MongoDB');
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch((err) => {
console.error('Failed to connect to MongoDB', err);
process.exit(1);
});
module.exports = app; 