export interface Data {
  invoices: Invoice[];
}  
  
export interface Invoice {
  invoiceId: string;        // Generated
  invoiceName: string;
  issueDate: Date;          // Generated
  startDate: Date;
  endDate: Date;
  suppName: string;
  custName: string;
  itemName: string;
  numItems: number;
  itemPrice: number;
  payableAmount: number;    // Generated
}
    
export type InvoiceId = Pick<Invoice, 'invoiceId'>;

export type EmptyObject = Record<string, never>;
    
export interface RequestHelperReturnType {
  statusCode: number;
  body: string | Buffer | Record<string, Error | EmptyObject>;
} 
    