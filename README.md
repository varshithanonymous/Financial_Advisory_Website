# Financial Advisory Website

Tailored solutions for retirement planning, investment management, taxes, and estate strategies.

## Setup

```bash
npm install
npm run dev
```

## Supabase Table

```sql
CREATE TABLE consultation_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name TEXT,
  email TEXT,
  age TEXT,
  assets TEXT,
  financial_goals TEXT,
  planning_concerns TEXT,
);
```

## Deploy

```bash
vercel --prod
```

Built with AI + Supabase
