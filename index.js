const path = require('path');
const methodOverride = require('method-override');
const { v4: uuid } = require('uuid');
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
    secret: 'notagoodsecret',  
    resave: false,
    saveUninitialized: true
}));
app.use(flash());

app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.comments = comments;
    next();
});

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

let comments = [
    { id: uuid(), username: 'Todd', comment: 'lol that is so funny!' },
    { id: uuid(), username: 'Skyler', comment: 'I like to go birdwatching with my dog' },
    { id: uuid(), username: 'Sk8erBoi', comment: 'Plz delete your account, Todd' },
    { id: uuid(), username: 'onlysayswoof', comment: 'woof woof woof' }
];

app.get('/', (req, res) => {
    res.redirect('/comments');
});

app.get('/comments', (req, res) => {
    res.render('index', { title: 'All Comments', comments });
});

app.get('/comments/new', (req, res) => {
    res.render('new', {title: 'Add Comment'});
});

app.post('/comments', (req, res) => {
    const { username, comment } = req.body;
    comments.push({ username, comment, id: uuid() });
    req.flash('success', 'Comment added successfully!');
    res.redirect('/comments');
});

app.get('/comments/:id', (req, res) => {
    const { id } = req.params;
    const comment = comments.find(c => c.id === id);
    if (!comment) {
        req.flash('error', 'Comment not found.');
        return res.redirect('/comments');
    }
    res.render('show', { title: 'View Comment', comment });
});

app.get('/comments/:id/edit', (req, res) => {
    const { id } = req.params;
    const comment = comments.find(c => c.id === id);
    if (!comment) {
        req.flash('error', 'Cannot edit, comment not found.');
        return res.redirect('/comments');
    }
    res.render('edit', { title: 'Edit Comment', comment });
});

app.patch('/comments/:id', (req, res) => {
    const { id } = req.params;
    const foundComment = comments.find(c => c.id === id);
    if (!foundComment) {
        req.flash('error', 'Comment not found.');
        return res.redirect('/comments');
    }
    foundComment.comment = req.body.comment;
    req.flash('success', 'Comment updated successfully!');
    res.redirect('/comments');
});

app.delete('/comments/:id', (req, res) => {
    const { id } = req.params;
    comments = comments.filter(c => c.id !== id);
    req.flash('success', 'Comment deleted successfully!');
    res.redirect('/comments');
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
