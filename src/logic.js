"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.split = split;
exports.join = join;
exports.leap = leap;
exports.handshake = handshake;
function split(input) {
    return input.replace(/[_A-Z]/g, function (match) { return (match === '_' ? ' ' : " ".concat(match)); }).trim();
}
function join(str1, str2) {
    return str1 + str2;
}
function leap(input) {
    return (input % 4 === 0 && input % 100 !== 0) || input % 400 === 0;
}
function handshake(input) {
    var actions = ['wink', 'double blink', 'close your eyes', 'jump'];
    var binary = input.toString(2);
    while (binary.length < 5) {
        binary = '0' + binary;
    }
    var result = [];
    for (var i = 0; i < 4; i++) {
        if (binary[4 - i] === '1') {
            result.push(actions[i]);
        }
    }
    if (binary[0] === '1') {
        result.reverse();
    }
    return result;
}
console.log(leap(2000));
console.log(handshake(26));
