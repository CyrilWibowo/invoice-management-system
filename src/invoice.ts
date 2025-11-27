import { Invoice, InvoiceId } from './types';
import { getData, setData } from './data';
import { newID } from './other';

export function createInvoice(invoiceName: string, startDate: Date, endDate: Date,
    suppName: string, custName: string, itemName: string,
    numItems: number, itemPrice: number): InvoiceId 
{
    // ERROR CONDITIONS (TODO)
    // 
    // 1. Start date must be before or on the Issue date
    // 2. End date must be after or on the Issue date
    // 3. Start date must be before the End date
    // 4. Number of items must be >= 0
    // 5. Item price must be >= $0

    const data = getData();
    const invoices = data.invoices;
    const invoice = createInvoiceObject(invoiceName, startDate, endDate, suppName,
        custName, itemName, numItems, itemPrice);
    invoices.push(invoice);
    setData(data);
    return { invoiceId: invoice.invoiceId }
}

////////////////////////////////////////////////////////////////////////////////
  ///////////////////////////// HELPER FUNCTIONS /////////////////////////////
////////////////////////////////////////////////////////////////////////////////

function createInvoiceObject(invoiceName: string, startDate: Date, endDate: Date,
    suppName: string, custName: string, itemName: string,
    numItems: number, itemPrice: number): Invoice
{
    return {
        invoiceId: newID(),
        invoiceName: invoiceName,

        issueDate: new Date(),
        startDate: startDate,
        endDate: endDate,

        suppName: suppName,
        custName: custName,

        itemName: itemName,
        numItems: numItems,
        itemPrice: itemPrice,
        payableAmount: numItems * itemPrice
    }
}