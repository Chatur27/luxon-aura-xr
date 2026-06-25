# Vercel deployment

1. Push the source project to a GitHub repository.
2. In Vercel, choose **Add New → Project**.
3. Import the Aura repository.
4. Keep these settings:
   - Framework preset: Next.js
   - Root directory: `./`
   - Build command: `npm run build`
   - Output directory: leave blank
5. Do not add `NEXT_PUBLIC_BASE_PATH`.
6. Select **Deploy**.

No environment variables are required.
