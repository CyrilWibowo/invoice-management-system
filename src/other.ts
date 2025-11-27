import { setData } from './data';
import { Data } from './types';
const crypto = require('crypto');
  
export function newID(): string 
{
    // Generate a random 21-character string using `crypto`
    return crypto.randomBytes(21).toString('hex').slice(0, 21);
}

export function clearData(): Record<string, never> 
{
    const resetData: Data = { invoices: [] };
    setData(resetData);
    return {};
}
