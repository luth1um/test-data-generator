import { randomBicForCode } from "test-data-kit";

import { COUNTRIES } from "../misc/countries.js";

/**
 * @type {import('../misc/countries').Country[]}
 */
export const BIC_SUPPORTED_COUNTRIES = [
  COUNTRIES.ANDORRA,
  COUNTRIES.AUSTRIA,
  COUNTRIES.BELGIUM,
  COUNTRIES.BULGARIA,
  COUNTRIES.CROATIA,
  COUNTRIES.CYPRUS,
  COUNTRIES.FRANCE,
  COUNTRIES.GERMANY,
  COUNTRIES.GREECE,
  COUNTRIES.ICELAND,
  COUNTRIES.IRELAND,
  COUNTRIES.ITALY,
  COUNTRIES.LATVIA,
  COUNTRIES.LIECHTENSTEIN,
  COUNTRIES.LITHUANIA,
  COUNTRIES.LUXEMBOURG,
  COUNTRIES.MALTA,
  COUNTRIES.MOLDOVA,
  COUNTRIES.MONACO,
  COUNTRIES.NETHERLANDS,
  COUNTRIES.NORWAY,
  COUNTRIES.POLAND,
  COUNTRIES.ROMANIA,
  COUNTRIES.RUSSIA,
  COUNTRIES.SAN_MARINO,
  COUNTRIES.SPAIN,
  COUNTRIES.SWITZERLAND,
  COUNTRIES.VATICAN_CITY,
];
export const BIC_SUPPORTED_COUNTRY_CODES = BIC_SUPPORTED_COUNTRIES.map((country) => country.isoCode);

/**
 * Generates a valid random BIC (Business Identifier Code) with 8 or 11 characters for the specified country code.
 *
 * @param {string} countryCode - The two-letter ISO country code (e.g., 'DE').
 * @returns {string} A valid, randomly generated BIC for the given country.
 * @throws {Error} If the country code is not supported.
 *
 * @example
 * const bic = generateBIC('DE');
 * console.log(bic); // e.g., 'DEUTDEFF500'
 */
export function generateBIC(countryCode) {
  if (!BIC_SUPPORTED_COUNTRY_CODES.includes(countryCode)) {
    throw new Error(`BIC generation for country code '${countryCode}' is not supported.`);
  }
  return randomBicForCode(countryCode);
}
