import request from 'sync-request-curl';
import { port, url } from '../../config.json';
import { IncomingHttpHeaders } from 'http';
import { RequestHelperReturnType } from '../types';

const SERVER_URL = `${url}:${port}`;
const TIMEOUT_MS = 5 * 1000;

type Method = 'POST' | 'PUT' | 'GET' | 'DELETE';

export function sendRequest(method: Method,
  endpoint: string,
  body: object = {},
  query: object = {},
  header: IncomingHttpHeaders = {}
): RequestHelperReturnType {
  return request(method, SERVER_URL + endpoint, {
    json: body,
    qs: query,
    headers: header,
    timeout: TIMEOUT_MS,
  });
}

export function expectError(
    res: RequestHelperReturnType, expectedStatusCode: number
) {
  expect(parseResponse(res)).toStrictEqual({ error: expect.any(String) });
  expect(res.statusCode).toStrictEqual(expectedStatusCode);
}

export function parseResponse(res: RequestHelperReturnType) {
  return JSON.parse(res.body.toString());
}

//////////////////////////// ROUTE REQUEST WRAPPERS ////////////////////////////

// Route for createInvoice
export function createInvoiceRequest(
    invoiceName: string, startDate: Date, endDate: Date, 
    suppName: string, custName: string, itemName: string,
    numItems: number, itemPrice: number
) {
  return sendRequest('POST', '/create-invoice', {
    invoiceName: invoiceName, 
    startDate: startDate, 
    endDate: endDate, 
    suppName: suppName, 
    custName: custName,
    itemName: itemName, 
    numItems: numItems, 
    itemPrice: itemPrice,
  });
}
  
