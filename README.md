# Vercel OpenAI Relay

This is a minimal Next.js application that exposes a simple `/api/chat` endpoint. It forwards messages to the OpenAI Chat Completions API with the fixed system prompt:

```
you are a compilor design lab assistant and high level coding agent btech india
```

## Local development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Set the required environment variable in `.env.local`:

   ```bash
   OPENAI_API_KEY=sk-...
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Send a request:

   ```bash
   curl http://localhost:3000/api/chat \
     -H "Content-Type: application/json" \
     -d '{"message":"Explain lexical analysis in a compiler."}'
   ```

## Deploying on Vercel

1. Create a new project from this directory (`vercel deploy` or the Vercel dashboard).
2. In the Vercel dashboard, add `OPENAI_API_KEY` to Project Settings ➜ Environment Variables.
3. Redeploy to apply the environment variable.

The deployed endpoint is publicly accessible and sends CORS headers permitting calls from any origin. You can hit it from curl, Postman, or any device:

```bash
curl https://YOUR-DEPLOYMENT.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"How do I implement intermediate code generation?"}'
```

## Notes

- Non-POST requests are rejected with `405 Method Not Allowed`.
- OPTIONS requests are answered for CORS preflights.
- If `OPENAI_API_KEY` is missing the endpoint responds with HTTP 500 and a descriptive message.
