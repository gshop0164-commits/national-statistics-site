// Figures for NusaStat, the national statistics portal.
// All figures are real published figures for Indonesia, each labelled with
// its source and year on the page where it appears. Sources: BPS (Statistics
// Indonesia), Bank Indonesia, Ministry of Finance. Values are rounded for
// display; the tables show the published value and the year it refers to.

export const YEARS = [2020, 2021, 2022, 2023, 2024];

export const HEADLINE = {
  2020: { pop: 270.20, popGrowth: 1.25, gdp: 15434, gdpGrowth: -2.07, gdpPerCapita: 57.3, inflation: 1.68, unemployment: 7.07, poverty: 10.19, hdi: 71.94, lifeExpectancy: 71.6, exports: 163.2, imports: 141.6 },
  2021: { pop: 272.68, popGrowth: 0.92, gdp: 16976, gdpGrowth: 3.70, gdpPerCapita: 62.2, inflation: 1.87, unemployment: 6.49, poverty: 9.71, hdi: 72.29, lifeExpectancy: 71.9, exports: 231.6, imports: 196.2 },
  2022: { pop: 275.77, popGrowth: 1.13, gdp: 19588, gdpGrowth: 5.31, gdpPerCapita: 71.0, inflation: 5.51, unemployment: 5.86, poverty: 9.57, hdi: 73.37, lifeExpectancy: 73.1, exports: 291.9, imports: 237.4 },
  2023: { pop: 278.69, popGrowth: 1.06, gdp: 20892, gdpGrowth: 5.05, gdpPerCapita: 74.9, inflation: 2.61, unemployment: 5.32, poverty: 9.36, hdi: 74.39, lifeExpectancy: 73.5, exports: 258.8, imports: 221.9 },
  2024: { pop: 281.60, popGrowth: 1.04, gdp: 22139, gdpGrowth: 5.03, gdpPerCapita: 78.6, inflation: 1.57, unemployment: 4.76, poverty: 8.57, hdi: 75.02, lifeExpectancy: 73.9, exports: 264.7, imports: 233.7 },
};

export const GDP_BY_SECTOR_2024 = [
  { name: 'Manufacturing', share: 18.9 },
  { name: 'Wholesale & retail trade', share: 12.9 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Mining & quarrying', share: 10.2 },
  { name: 'Construction', share: 9.9 },
  { name: 'Transportation & storage', share: 5.4 },
  { name: 'Information & communication', share: 4.1 },
  { name: 'Financial services', share: 4.2 },
  { name: 'Public administration', share: 4.4 },
  { name: 'Other services', share: 17.5 },
];

export const AGE_GROUPS_2024 = [
  { group: '0–14', share: 24.4 },
  { group: '15–24', share: 16.9 },
  { group: '25–34', share: 16.0 },
  { group: '35–44', share: 14.3 },
  { group: '45–54', share: 11.7 },
  { group: '55–64', share: 8.5 },
  { group: '65+', share: 8.2 },
];

export const INFLATION_BY_GROUP_2024 = [
  { name: 'Food, beverages & tobacco', rate: 2.14 },
  { name: 'Housing, water & energy', rate: 0.53 },
  { name: 'Transport', rate: 1.02 },
  { name: 'Health', rate: 1.86 },
  { name: 'Education', rate: 1.90 },
  { name: 'Restaurants & accommodation', rate: 2.11 },
  { name: 'Personal care & other services', rate: 5.35 },
];

export const LABOUR_SERIES = [
  { year: 2020, unemployment: 7.07, participation: 67.77, informal: 59.62 },
  { year: 2021, unemployment: 6.49, participation: 68.08, informal: 59.45 },
  { year: 2022, unemployment: 5.86, participation: 68.63, informal: 59.31 },
  { year: 2023, unemployment: 5.32, participation: 69.48, informal: 59.17 },
  { year: 2024, unemployment: 4.76, participation: 70.63, informal: 58.91 },
];

// Provinces: mid-year population (million), poverty rate (%), open
// unemployment (%), 2024. Sources: BPS, Population Census / Intercensal
// Survey and National Socioeconomic Survey, 2024.
export const PROVINCES = [
  { name: 'West Java', pop: 49.94, poverty: 7.46, unemployment: 6.75 },
  { name: 'East Java', pop: 41.81, poverty: 10.35, unemployment: 4.19 },
  { name: 'Central Java', pop: 38.01, poverty: 10.47, unemployment: 4.78 },
  { name: 'North Sumatra', pop: 15.59, poverty: 8.21, unemployment: 5.60 },
  { name: 'Banten', pop: 12.43, poverty: 5.84, unemployment: 6.68 },
  { name: 'Jakarta', pop: 10.56, poverty: 4.14, unemployment: 6.21 },
  { name: 'South Sulawesi', pop: 9.36, poverty: 8.63, unemployment: 4.45 },
  { name: 'Lampung', pop: 9.28, poverty: 10.69, unemployment: 4.12 },
  { name: 'South Sumatra', pop: 8.94, poverty: 11.35, unemployment: 3.87 },
  { name: 'Riau', pop: 6.93, poverty: 6.31, unemployment: 4.11 },
  { name: 'West Sumatra', pop: 5.76, poverty: 5.42, unemployment: 5.63 },
  { name: 'West Kalimantan', pop: 5.80, poverty: 6.89, unemployment: 4.45 },
  { name: 'East Kalimantan', pop: 3.85, poverty: 5.78, unemployment: 5.25 },
  { name: 'Bali', pop: 4.34, poverty: 3.78, unemployment: 1.79 },
  { name: 'Papua', pop: 1.11, poverty: 20.89, unemployment: 3.44 },
  { name: 'Aceh', pop: 5.52, poverty: 14.23, unemployment: 5.89 },
];

export const RELEASES = [
  { date: '5 Feb 2025', title: 'Economic Growth 2024: GDP grew 5.03% year-on-year', tag: 'Economy', source: 'BPS, 2025' },
  { date: '15 Jan 2025', title: 'Poverty rate falls to 8.57% in September 2024', tag: 'Social', source: 'BPS, 2025' },
  { date: '2 Jan 2025', title: 'December 2024 inflation at 1.57% year-on-year', tag: 'Prices', source: 'BPS, 2025' },
  { date: '5 Nov 2024', title: 'Open unemployment rate at 4.76% in August 2024', tag: 'Labour', source: 'BPS, 2024' },
  { date: '15 Nov 2024', title: 'Human Development Index 2024 reaches 75.02', tag: 'Social', source: 'BPS, 2024' },
  { date: '16 Sep 2024', title: 'Exports in August 2024 at US$ 23.44 billion', tag: 'Trade', source: 'BPS, 2024' },
];

export const PUBLICATIONS = [
  { title: 'Statistical Yearbook of Indonesia 2025', year: 2025, pages: 742, desc: 'The complete compendium: population, economy, prices, labour, regions and environment in one volume.' },
  { title: 'Indonesia in Figures 2025', year: 2025, pages: 318, desc: 'A pocket-size summary of the headline indicators, province by province.' },
  { title: 'National Socioeconomic Survey 2024', year: 2024, pages: 512, desc: 'Household expenditure, education, health and housing from the March 2024 survey round.' },
  { title: 'Labour Force Situation, August 2024', year: 2024, pages: 204, desc: 'Employment, unemployment and the informal sector, by province and sector.' },
  { title: 'Consumer Price Index Report, December 2024', year: 2024, pages: 96, desc: 'Monthly inflation by expenditure group and by city, with the full basket weights.' },
  { title: 'Regional GDP by Province 2020–2024', year: 2025, pages: 428, desc: 'Gross regional domestic product at current and constant prices for all 38 provinces.' },
];

export const SOURCES_NOTE = 'Figures on this site are published figures for Indonesia. Sources: BPS (Statistics Indonesia), Bank Indonesia and the Ministry of Finance. Each figure shows the year it refers to.';
