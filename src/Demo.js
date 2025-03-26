"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express = require("express");
var logic_1 = require("./logic");
var app = express();
var port = 8000;
app.get('/split/:input', function (req, res) {
    var inputString = req.params.input;
    var revisedString = (0, logic_1.split)(inputString);
    res.json({ revisedString: revisedString });
});
app.get('/concatenate/:str1/:str2', function (request, response) {
    var _a = request.params, str1 = _a.str1, str2 = _a.str2;
    var revisedString = (0, logic_1.join)(str1, str2);
    response.json({ revisedString: revisedString });
});
app.listen(port, function () {
    console.log("Server is running on http://localhost:8000");
});
app.get('/leap/:input', function (req, res) {
    var inputNumber = parseInt(req.params.input, 10);
    var isLeap = (0, logic_1.leap)(inputNumber);
    res.json({ isLeap: isLeap });
});
app.get('/handshake/:input', function (req, res) {
    var inputNumber1 = parseInt(req.params.input);
    var actions = (0, logic_1.handshake)(inputNumber1);
    res.json({ actions: actions });
});
