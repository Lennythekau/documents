Create a docker container running a postgres database, provide the url of the form in `.env`. e.g.

```sh
docker run --name drizzle-postgres -e POSTGRES_PASSWORD=mypassword -d -p 5433:5432 postgres
```

The url will be of this form:

```txt
postgres://<user>:<password>@<host>:<port>/<database>
```

eg postgres://postgres:mypassword@localhost:5433/postgres

Update the database with the schema:

```sh
pnpx drizzle-kit push
```

Then run `pnpm run dev` as per usual.
