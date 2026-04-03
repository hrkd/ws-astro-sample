import csvtojson from 'csvtojson';
import { resolve } from 'path';

export interface Country {
  id: number;
  name: string;
  capital: string;
  population: number;
  region: string;
  currency: string;
}

const csvPath = resolve('src/data/countries.csv');

export async function getCountries(): Promise<Country[]> {
  const rows = await csvtojson().fromFile(csvPath);
  return rows.map((row) => ({
    id: Number(row.id),
    name: row.name,
    capital: row.capital,
    population: Number(row.population),
    region: row.region,
    currency: row.currency,
  }));
}
