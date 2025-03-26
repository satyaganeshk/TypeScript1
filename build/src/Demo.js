"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express = require("express");
const logic_1 = require("./logic");
const app = express();
const port = 8000;
app.get('/split/:input', (req, res) => {
    const inputString = req.params.input;
    const revisedString = (0, logic_1.split)(inputString);
    res.json({ revisedString });
});
app.get('/concatenate/:str1/:str2', (request, response) => {
    const { str1, str2 } = request.params;
    const revisedString = (0, logic_1.join)(str1, str2);
    response.json({ revisedString });
});
app.listen(port, () => {
    console.log(`Server is running on http://localhost:8000`);
});
app.get('/leap/:input', (req, res) => {
    const inputNumber = parseInt(req.params.input, 10);
    const isLeap = (0, logic_1.leap)(inputNumber);
    res.json({ isLeap });
});
app.get('/handshake/:input', (req, res) => {
    const inputNumber1 = parseInt(req.params.input);
    const actions = (0, logic_1.handshake)(inputNumber1);
    res.json({ actions });
});
