# Card Pair

Card Pair is a cream flashcard with a navy phonetic line. An admin writes a short phrase and a phonetic hint as plain text. A learner marks each flip **Heard** or **Again**. The desk does not open a microphone and does not run a pronunciation engine.

HEARD_PCT counts those marks and files a sentence in the form `4 of 5, 80 percent.` The switch for that job is `heardEnabled`.

## What you can do

- Keep a phrase on the cream face and a hint such as `GUHD MOR-ning` on the navy line.
- Mark a flip heard or again. The history stays on the card.
- Run HEARD_PCT from the admin jobs button or with `npm run jobs`.
- Turn filing on or off with `heardEnabled` in admin settings.
- Sign in as admin, staff, or learner. Staff may add cards. Staff cannot edit roles or delete users; those server actions refuse the request.
- Read the journal, download CSV, and switch the desk between dark and light. The card stays cream and the hint stays navy.

## Seed

This install ships five phrase cards for the learner account. `good morning` / `GUHD MOR-ning` has five flips: four heard and one again. After the seed job, that card’s filing line is `4 of 5, 80 percent.` The other four cards have no flips and file `0 of 0, 0 percent.` `heardEnabled` is true.

## Run

```bash
npm install
npx prisma migrate deploy
npx prisma db seed
npm run jobs
npm run build
npm run dev
```

The database is SQLite at `prisma/dev.db`. Sessions are HS256 JWTs in an httpOnly cookie. There is no Redis, email delivery, checkout, file upload, or live model.

## Demo accounts

- Admin: `admin@cardpair.test` / `Admin12345!`
- Staff: `staff@cardpair.test` / `Staff12345!`
- Learner: `user@cardpair.test` / `User12345!`

## Contact
Imran Ahmed
Email: me@imrandev.bd
GitHub: https://github.com/imranbru99
