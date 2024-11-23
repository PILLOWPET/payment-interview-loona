# advance-payment-interview

System Requirements:

- [Node 18.18](https://nodejs.org/en) or later
- [PNPM](https://pnpm.io/installation)
- [Supabase](https://supabase.com/docs/guides/local-development)
- [Docker Desktop](https://docs.docker.com/desktop/)
- [Vercel account](https://vercel.com) (Free)
- [Github account](https://github.com) (Free)

## Getting Started

- Start by forking this repository to your own Github account (outside of the malibou-org).
- Make this repository `Private`
- Create a project in Vercel and connect your repository to this project in Vercel by clicking "Add new..." > "Project" and granting access to your Github repository.
- Create a project in Supabase under the "Free tier" with a PostgreSQL database
- Copy the `.env.example` > `.env` in the repository
- Follow the instructions at https://supabase.com/docs/guides/local-development/cli/getting-started to get the Docker environment running with your supabase database locally
- Take the database URL and replace it in your `.env` with the correct URL so that your app connects to your database
- Install the dependencies

```zsh
pnpm i
```

- Run the development server:

```zsh
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You should see a page with `Aucun salarié trouvé`

> This is because we do not have any data in our database yet.

## Seeding the database with data

The app already has data that you can use to setup your database.
In your terminal, in the root folder, run:

```zsh
npx prisma db push
npx prisma db seed
```

Now when restarting the server, you should have a list of employees in a select.

## Deploying in production

- In order to deploy on Vercel, just push to the main branch, you can then access your Deployments logs from the project page.
- You will need to setup the variables in Vercel:
  - `DATABASE_URL`: use the Database URL from your project settings in supabase
  - `DIRECT_URL`: URL used for prisma, it should end with port 5432, if your `DATABASE_URL` is `postgresql://postgres:password@aws-XXX-XXX:6543/postgres?[parameters]` then your direct url is ``postgresql://postgres:password@aws-XXX-XXX:5432/postgres`
  - `NEXT_PUBLIC_APP_URL`: use the link in the format `my-project.vercel.app` given by Vercel deployments
- Create your schema in the database and data with Prisma in your production DB. This can be done in CLI or with the deployment build parameters by using the commands `push`, `deploy` and `seed` of Prisma.
- Give access to `@PILLOWPET` on Github to your repository as `Collaborator` (Settings > Collaborators > Add people)
- Make sure that `Vercel Authentication` in `Deployment protection` is set to `Standard` and share your deployment URL with Hadrien

## Common pitfalls 🧨

- "Outdated Prisma client" when deploying to Vercel

This means that the client was not generated during the build process
You should go to your project settings > Build & development Settings > Build command > Set "pnpm run vercel-build"

- "Database calls failing" on the deployed Vercel version

Try adding `?pgbouncer=true&connection_limit=1` at the end of the `DATABASE_URL` and redeploy

- Other issues?

Reach out to hadrien.lucas [at] malibou.co if you need help.
