import express, { json, Request, Response } from 'express';
import config from '../config.json';
import { createInvoice } from './invoice'; 

// Set up web app
const app = express();
// Use middleware that allows us to access the JSON body of requests
app.use(json());

const PORT: number = parseInt(process.env.PORT || config.port);
const HOST: string = process.env.IP || '127.0.0.1';

const port = process.env.PORT || 5000;

app.get("/", (req, res) => {
  return res.status(200).send({
    message: "Hello World!",
  });
});

app.post('/create-invoice', (req: Request, res: Response) => {
  const {
    invoiceName,
    startDate,
    endDate,
    suppName,
    custName,
    itemName,
    numItems,
    itemPrice,
  } = req.body;

  console.log("hi from server.ts");

  // const result = createInvoice(
  //   invoiceName, startDate, endDate, suppName, custName,
  //   itemName, numItems, itemPrice
  // );
  // console.log(result); 
  // res.json(result);

  try {
    const result = createInvoice(
      invoiceName, startDate, endDate, suppName, custName,
      itemName, numItems, itemPrice
    );
    console.log(result);
    res.json(result);
  } catch (e) {
    console.log(e);
    res.status(400).json({ error: "NOT WORKING LOL" });
  }

});

// start server
const server = app.listen(PORT, HOST, () => {
  console.log(`⚡️ Server started on port ${PORT} at ${HOST}`);
});


module.exports = app;