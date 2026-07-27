/**
 * TestData.ts
 * Typed, centralised test-data manager.
 * Replaces loose users.json references and ad-hoc inline credentials.
 */

export const Users = {
  admin: {
    username: process.env.USERNAME || 'tomsmith',
    password: process.env.PASSWORD || 'SuperSecretPassword!',
    role: 'admin',
  },
} as const;

export const Products = {
  searchKeyword: 'T-Shirt',
} as const;

export const UploadFiles = {
  samplePdf: 'sample.pdf',
} as const;
