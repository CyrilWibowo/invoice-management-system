import { 
  parseResponse, 
  expectError, 
  createInvoiceRequest 
} from './testHelper';
import { createInvoice } from '../invoice';
import { clearData } from '../other';

// Set a valid start date a month before current date
const validStartDate = new Date();
validStartDate.setMonth(validStartDate.getMonth() - 1);
// Set a valid end date a month after current date
const validEndDate = new Date();
validEndDate.setMonth(validEndDate.getMonth() + 1);

describe('POST /create-invoice', () => {
    // Resets data before each test.
    beforeEach(() => {
      clearData();
    });
  
    describe('Expected errors', () => {
      test('start date is after the current/issue date', () => {
        const result = createInvoiceRequest(
          'example_name', validEndDate, validEndDate,
          'some_supplier', 'some_customer', 'some_item', 10, 77
        );
        expectError(result, 400);
      });

      test('end date is before the current/issue date', () => {
        const result = createInvoiceRequest(
          'example_name', validStartDate, validStartDate,
          'some_supplier', 'some_customer', 'some_item', 10, 77
        );
        expectError(result, 400);
      });

      test('end date is before the start date', () => {
        const result = createInvoiceRequest(
          'example_name', validEndDate, validStartDate,
          'some_supplier', 'some_customer', 'some_item', 10, 77
        );
        expectError(result, 400);
      });

      test('negative number of items added', () => {
        const result = createInvoiceRequest(
          'example_name', validStartDate, validEndDate,
          'some_supplier', 'some_customer', 'some_item', -10, 77
        ); 
        expectError(result, 400);
      });

      test('negative price of items added', () => {
        const result = createInvoiceRequest(
          'example_name', validStartDate, validEndDate,
          'some_supplier', 'some_customer', 'some_item', 10, -77
        );
        expectError(result, 400);
      });
    });

    describe('Successful name updates', () => {
      test('successfully created invoice', () => {
        // FUNCTION TEST (WORKING CONDITION)
        // const result = createInvoice('example_name', validStartDate, validEndDate,
        //     'some_supplier', 'some_customer', 'some_item', 10, 77);
        // console.log(result);
        // expect(result).toStrictEqual({ invoiceId: expect.any(String) });

        // SERVER TEST
        const result = createInvoiceRequest(
          'example_name', validStartDate, validEndDate,
          'some_supplier', 'some_customer', 'some_item', 10, 77
        );
        console.log(result);
        expect(parseResponse(result)).toStrictEqual({ invoiceId: expect.any(String) });
        expect(result.statusCode).toStrictEqual(200);
      });
    });
  });
  