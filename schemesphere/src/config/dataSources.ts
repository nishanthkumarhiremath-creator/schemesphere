export type DataSourceConfig = {
  key: string;
  name: string;
  url: string;
  kind: "api" | "scrape" | "configured-scrape";
  cadenceHours: number;
};

export const dataSources: DataSourceConfig[] = [
  { key: "myscheme", name: "MyScheme", url: "https://www.myscheme.gov.in", kind: "api", cadenceHours: 24 },
  { key: "nsp", name: "National Scholarship Portal", url: "https://scholarships.gov.in", kind: "scrape", cadenceHours: 12 },
  { key: "pmkisan", name: "PM-KISAN", url: "https://pmkisan.gov.in", kind: "scrape", cadenceHours: 24 },
  { key: "dbtbharat", name: "DBT Bharat", url: "https://dbtbharat.gov.in", kind: "scrape", cadenceHours: 24 },
  { key: "aicte", name: "AICTE Schemes", url: "https://www.aicte-india.org/schemes", kind: "scrape", cadenceHours: 12 },
  { key: "startupindia", name: "Startup India", url: "https://www.startupindia.gov.in", kind: "scrape", cadenceHours: 24 },
  { key: "stateportals", name: "State Government Portals", url: "https://services.india.gov.in", kind: "configured-scrape", cadenceHours: 24 },
  { key: "buddy4study", name: "Buddy4Study", url: "https://www.buddy4study.com", kind: "scrape", cadenceHours: 12 },
  { key: "vidyasaarathi", name: "Vidyasaarathi", url: "https://www.vidyasaarathi.co.in", kind: "scrape", cadenceHours: 12 }
];
