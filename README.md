# Test Drive Booking

A web app where customers book test drives and a dealership manages its vehicles and bookings.

> **Status:** In progress. This is a learning project, not a real dealership.

## Features (planned)

- [ ] Browse available vehicles
- [ ] Sign in with GitHub
- [ ] See free time slots, then book or cancel a test drive
- [ ] Admin: manage vehicles and opening hours, view the day's bookings
- [ ] Email confirmation
- [ ] No double bookings, enforced by the database

## Tech stack

| Area | Technology |
|---|---|
| Framework | Next.js (React) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Database | PostgreSQL on Neon |
| ORM | Prisma |
| Authentication | Auth.js |
| Email | Resend |
| Hosting | Vercel |

## Skills this project demonstrates

As each feature is completed, this project shows:

- **Full-stack development:** user interface, server logic and database in one app
- **Database design:** related tables, constraints and migrations
- **Concurrency:** preventing two people from booking the same car at the same time
- **Authentication and authorisation:** separate customer and admin access
- **API integration:** sending email through a third-party service
- **Security:** input validation and secrets kept out of the repository
- **Date and time handling:** storing UTC and displaying South African time
- **Deployment:** hosting a live app that updates from GitHub

## Data model

| Table | Main fields |
|---|---|
| User | id, name, email, role |
| Vehicle | id, make, model, year |
| OpeningHours | weekday, opensAt, closesAt |
| Booking | id, userId, vehicleId, startsAt, endsAt, status |

## Run locally

```bash
git clone <your-repo-url>
cd test-drive-booking
npm install
npm run dev
```

Then open http://localhost:3000.

Environment variables and database setup steps will be added as those features are built. Never commit your `.env` files.

## What I learned

### Keeping the app server and database close together

I chose Frankfurt (`aws-eu-central-1`) for my Neon database, and Frankfurt
(`fra1`) for my Vercel functions.

The database is queried by the app server, not by the user's browser. A page
may run several queries, so distance between the server and database adds
delay each time. Although Vercel offers Cape Town, which is closer to me,
my server code would then have to reach across continents for every query.

**Trade-off:** South African users are further from the server, but the
server and database can communicate quickly.