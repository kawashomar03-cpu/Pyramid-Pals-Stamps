# Pyramid Pals Stamp Club

Child-friendly stamp-collection site for the BMKT303 "The Consumer Unlocked" project (Bonjus: Pyramid Pals).

Players pick a nickname, tap the Pal they found in a pack (Ananas, Mishmish, Freiz, Manga, Lemonada), collect stamps and redeem rewards. Each account can redeem at most **2 free juices per day**.

It is a plain static site: no build step, no dependencies.

```
index.html   page structure
styles.css   design
app.js       stamps, rewards, accounts, 2-juice daily limit
favicon.svg  tab icon
vercel.json  Vercel settings
```

## Run it locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit http://localhost:8000.

## Put it on GitHub
1. Create a new empty repository on github.com (for example `pyramid-pals-stamp-club`).
2. In this folder run:
   ```
   git init
   git add .
   git commit -m "Pyramid Pals Stamp Club"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/pyramid-pals-stamp-club.git
   git push -u origin main
   ```
   (Or use "Add file > Upload files" on GitHub and drop in everything in this folder.)

## Deploy on Vercel
1. Sign in at vercel.com with your GitHub account.
2. Choose **Add New > Project** and import the repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty, Root Directory `./`.
4. Click **Deploy**. Vercel gives you an address like `https://pyramid-pals-stamp-club.vercel.app`.
5. Every `git push` to `main` redeploys automatically.

## QR code
Once you have the live address, make a QR code that points to it (any QR generator works, or ask Claude). Print it at least 3 cm wide and test the printed copy.

## Edit the content
In `app.js`, change `PALS` (names, colours), `REWARDS` (names, stamp costs) and `MAX_JUICE` (daily juice limit).

## Prototype limits
Accounts and stamps are saved in each visitor's own browser (`localStorage`). Clearing browser data resets them, and the 2-juice limit is enforced only on that device. For a real launch, add a backend (for example a Vercel serverless function with a database) so that:
- each pack carries a one-time code that is checked before a stamp is added,
- accounts are created with parent consent,
- the 2-juice-per-day limit is checked on the server.
