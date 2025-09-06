const { app } = require('./app');

// Routes
const { Homepage } = require('./routes/HomepageRoute');
const { getProfile, changePassword,changeFirstLastName,enableOtp } = require('./routes/ProfileRoutes');
const { getNotes, getNoteById, createNote, updateNote, patchNote, deleteNote } = require('./routes/NoteRoutes');
const { getCategories, createCategory, deleteCategory } = require('./routes/CategoryRoutes');
const {register} = require('./routes/registerRoute');
const {loginStart} = require('./routes/loginStartRoute');
const {loginVerify} = require('./routes/loginVerifyRoute');
const {forgotPassword} = require('./routes/forgot-passwordRoute');
const {resetPassword} = require('./routes/reset-passwordRoute');
const {logout} = require('./routes/logoutRoute');

// Endpoints
// --- Homepage ---
app.get('/', Homepage);

// --- Auth ---
app.post('/auth/register', register);
app.post('/auth/login/start', loginStart);
app.post('/auth/login/verify', loginVerify);
app.post('/auth/forgot-password', forgotPassword);
app.post('/auth/reset-password', resetPassword);
app.delete('/auth/logout', logout);

// --- Categories ---
app.get('/categories', getCategories);
app.post('/categories', createCategory);
app.delete('/categories/:id', deleteCategory);

// --- Notes ---
app.get('/notes', getNotes);
app.get('/notes/:id', getNoteById);
app.post('/notes', createNote);
app.put('/notes/:id', updateNote);
app.patch('/notes/:id', patchNote);
app.delete('/notes/:id', deleteNote);

// --- Profile ---
app.get('/profile', getProfile);
app.post('/profile/change-password', changePassword);
app.post('/profile/change-first-last-name', changeFirstLastName);
app.post('/profile/enable-otp', enableOtp);

module.exports = { app };




