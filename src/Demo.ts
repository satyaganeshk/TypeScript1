import express = require('express');
import { Request, Response } from 'express';
import { split, join , leap, handshake} from './logic';

const app = express();
const port = 8000;


app.get('/split/:input', (req: Request, res: Response) => {
  const inputString = req.params.input;
  const revisedString = split(inputString);
  
  res.json({ revisedString });
});

app.get('/concatenate/:str1/:str2', (request, response) => {
  const { str1, str2 } = request.params;
  const revisedString = join(str1, str2);
  
  response.json({ revisedString });
});


app.listen(port, () => {
  console.log(`Server is running on http://localhost:8000`);
}); 

app.get('/leap/:input', (req: Request, res: Response) => {
    const inputNumber = parseInt(req.params.input, 10);
    const isLeap = leap(inputNumber);

    res.json({ isLeap });
});

app.get('/handshake/:input', (req: Request, res: Response) => {
    const inputNumber1 = parseInt(req.params.input);
    const actions = handshake(inputNumber1);

    res.json({ actions });
})