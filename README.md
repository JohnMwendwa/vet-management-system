# Project Screenshot

![vet-management-system vercel app_dashboard (1)](https://github.com/JohnMwendwa/vet-management-system/assets/72663882/104f8d8d-6309-48a7-8a70-3047f3a7103a)

## Technologies Used <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Hammer%20and%20Wrench.png" alt="Hammer and Wrench" width="30" height="30" />

- Material-tailwind/react (UI)
- Next.js (Full stack app)
- Next-auth (Authorization & Authentication)
- MongoDB (Storage of app data)
- Faker-js (Dummy data)
- Mongoose (Database schema)
- Bcrypt (Hashing passwords before they're stored in the database)
- Fullcalendar (Booking and keeping track of appointments)

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Parachute.png" alt="Parachute" width="30" height="30" />

Use Node.js 20.6 or newer, then install the dependencies:

```bash
npm install
```

Copy the example environment file and fill in the values:

```bash
cp .env.example .env.local
```

`NEXTAUTH_SECRET` must be set to a long random value in every environment.

Before running the app, ensure your local mongodb server is running or skip this part if you're using an online database

```bash
# In your command-line, go to where your mongodb bin is installed by running the following command (Tweak in accordance with your mongodb installation folder)

cd ../../mongodb/bin

# Then start the mongodb server by running the following command

net start mongodb

```

Then, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## User Roles and permissions

The app has 3 types of users, namely :

1.  Doctors
2.  Nurses
3.  Clients

Upon creating an account (by signing up), the default role assigned to the newly created account is that of a client.

The 3 users have the following permissions:

I. Doctor

- Doctors can manage client accounts from the Clients page and doctor/nurse accounts from the Employees page.
- A doctor cannot change their own role, delete their own account, or demote/delete the last remaining doctor.
- The old pre-filled demo login has been removed from the application. Use the bootstrap command below to create the first doctor.

II. Nurses

- Nurses have no administrative access. The dashboard's client and employee directories are restricted to doctors.
- Self-service profile editing is not implemented yet.

III. Clients

- Clients have no administrative access. The dashboard's client and employee directories are restricted to doctors.
- Self-service profile editing is not implemented yet.

## Create the first doctor

After copying `.env.example` to `.env.local`, set the `ADMIN_*` values and run:

```bash
npm run create-admin
```

This creates a doctor account using the password from the environment. Remove the admin values from `.env.local` after the account exists.

## Checks

```bash
npm run typecheck
npm run lint
npm run test
```

## Learn More <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Open%20Book.png" alt="Open Book" width="25" height="25" />

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Travel%20and%20places/Rocket.png" alt="Rocket" width="30" height="30" />

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
