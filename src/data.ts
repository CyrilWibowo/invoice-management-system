const fs = require('fs');
const path = require('path');
import { Data } from './types';

const dataPath = path.resolve(__dirname, './dataStore.json')

const getData = () => {
  const data = fs.readFileSync(dataPath);
  return JSON.parse(String(data));
};

const setData = (newData: Data) => {
  const data = JSON.stringify(newData);
  fs.writeFileSync(dataPath, data);
};

export { getData, setData }
