# Vending Shelf Planner

A 3D vending machine shelf planner with an AI assistant that anyone can use without signing in.

- `index.html` is the whole app (3D machine, calculator, assistant chat).
- `api/chat.js` is a small server function. It keeps your Anthropic API key secret and sends the
  chat to Claude. The page itself runs the calculator tools the assistant asks for.

The same `index.html` also works as a claude.ai artifact. There, visitors use their own claude.ai
sign-in. On your own website it uses `/api/chat` instead.

## Put it online (Vercel, free plan)

1. Get an API key: sign in at https://platform.claude.com, open **API keys**, create one.
   Under **Limits**, set a monthly spend limit (for example $20), because every visitor's
   question is charged to you.
2. Put this folder in a GitHub repository (only this `vending-planner` folder).
3. Sign in at https://vercel.com, choose **Add New → Project**, and import that repository.
4. Before deploying, open **Environment Variables** and add
   `ANTHROPIC_API_KEY` = your key.
5. Press **Deploy**. Vercel gives you a link like `https://vending-shelf-planner.vercel.app`.
   Share that link: anyone can open it and use the assistant.

Never put the key in `index.html` or commit it to GitHub.

## Cost and limits

- Model: Claude Opus 5.5 at low effort. A typical question costs a fraction of a cent to a
  few cents, depending on how many calculator steps it needs.
- Each visitor is limited to 60 assistant calls per 10 minutes (see `MAX_CALLS` in `api/chat.js`).
- If Claude declines a request for safety reasons, the server lets the API retry it on another
  model automatically (`fallbacks: "default"`). Remove those two lines to turn that off.

## Try it on your computer

```
npm install
npx vercel dev
```

Then open http://localhost:3000. `vercel dev` needs `ANTHROPIC_API_KEY` set in your terminal
or in a `.env.local` file (keep that file out of git).
