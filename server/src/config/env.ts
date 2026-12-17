import 'dotenv/config';
import { z } from 'zod';
const schema=z.object({NODE_ENV:z.string().default('development'),PORT:z.coerce.number().default(4000),DATABASE_URL:z.string().min(1),JWT_SECRET:z.string().min(32),FRONTEND_URL:z.string().default('http://localhost:5173'),GROQ_API_KEY:z.string().optional(),GROQ_MODEL:z.string().default('openai/gpt-oss-120b'),HINDSIGHT_API_KEY:z.string().optional(),HINDSIGHT_BASE_URL:z.string().url().default('https://api.hindsight.ai'),HINDSIGHT_BANK_ID:z.string().optional(),DEMO_SEED:z.string().default('false'),DEMO_PASSWORD:z.string().optional(),MAX_UPLOAD_MB:z.coerce.number().default(5)});
export const env=schema.parse(process.env);
