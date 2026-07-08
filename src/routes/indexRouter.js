const { Router } = require("express");

const inderRouter = Router()

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  },
  {
    text: 'Hello there',
    user: "Obi-Wan Kenobi",
    added: new Date()
  }
];

inderRouter.get('/', (req, res) => {
  res.render("index",  { title: "Mini Messageboard", messages: messages });
})

inderRouter.get('/new', (req, res) => {
  res.render("form");
})

inderRouter.post('/new', (req, res) => {
  const messageText = req.body.messageText;
  const messageUser = req.body.messageUser;
  messages.push({ text: messageText, user: messageUser, added: new Date() });
  res.redirect("/");
})

inderRouter.get('/message/:id', (req, res) => {
  const id = req.params.id;
  res.render("message", {
    message: messages[id]
  })
})


module.exports = inderRouter;