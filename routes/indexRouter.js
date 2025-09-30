const express = require('express');

const indexRouter = express.Router();

const messages = require('../models/messages.js');

indexRouter.get('/', (req, res) => {
    res.render('index', {title: "Mini Messageboard", messages: messages});
})

indexRouter.get('/new', (req, res) => {
    res.render('form');
})

indexRouter.post('/new', (req, res) => {
    messages.push({ text: req.body.message, user: req.body.name, added: new Date() });

    res.redirect('/')
})

indexRouter.get('/messages/:messageId', (req, res) => {
    const message = messages[req.params.messageId];
    if (!message) {
        res.status(404).send("<div>404 Not Found</div>");
    }
    res.render('message', {message: message});
})

module.exports = indexRouter;