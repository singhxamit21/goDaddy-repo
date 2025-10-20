import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';
import dotenv from 'dotenv';


dotenv.config();


global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;


global.importMeta = {
  env: {
    VITE_GITHUB_API_URL: process.env.VITE_GITHUB_API_URL || 'https://api.github.com',
  },
};