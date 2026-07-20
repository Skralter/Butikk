# Bestilling-skjelett

Enkel nettapp: brukere registrerer seg, admin godkjenner via lenke i e-post,
godkjente brukere kan bestille antall av aktive varer.

## Kom i gang

1. `npm install`
2. Kopier `.env.example` til `.env` og fyll inn:
   - `ADMIN_EMAIL` – hvor godkjenningsvarsler sendes
   - `APP_URL` – f.eks. http://localhost:3000 (eller din prod-URL)
   - SMTP-verdier – hvis disse ikke er satt, blir e-poster bare logget til
     konsollen (nyttig for lokal testing uten e-postkonto)
3. `npm start`
4. Åpne http://localhost:3000/registrer

## Gjøre noen til admin

Det finnes ingen UI for dette ennå – kjør:

```
node -e "require('./db').prepare(\"UPDATE users SET er_admin = 1 WHERE epost = ?\").run('din@epost.no')"
```

Da får brukeren tilgang til /admin, hvor man kan opprette varer og se
bestillingsoversikt (godkjenning av nye brukere skjer fortsatt via lenken
i e-posten, ikke i admin-panelet – kan legges til om ønskelig).

## Struktur

- `server.js` – oppsett av Express, sesjoner, ruter
- `db.js` – SQLite-skjema (users, varer, bestillinger)
- `routes/auth.js` – registrering, innlogging, utlogging
- `routes/admin.js` – godkjenning/avslag av brukere, varestyring
- `routes/orders.js` – bestillingsflyt
- `utils/email.js` – sender e-post (eller logger til konsoll hvis SMTP ikke er satt opp)
- `views/` – EJS-maler

## Neste steg å vurdere

- Admin-UI for å godkjenne/avslå brukere (ikke bare via e-postlenke)
- Flere varer aktive samtidig, kategorisering
- Passordreset
- Migrere fra SQLite til Postgres ved behov for ekte drift/skalering
