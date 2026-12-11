# WNR-CODE Laporan Relay

One Cloudflare Worker receives reports and routes them to registered repositories
under `wnr-code`. Repository destinations are selected by the server-side app
registry; report payloads cannot choose a repository.

## Cloudflare setup

The Worker is named `laporan` and uses a D1 database named `laporan`, bound as
`DB`. The database must contain `apps` and `reports` tables. Configure these
Worker secrets:

- `GITHUB_TOKEN`: Fine-grained token with Issues read/write access to the target
  repositories and Metadata read-only.
- `REGISTRY_ADMIN_TOKEN`: A separate, randomly generated secret used only to
  register applications. Do not reuse the GitHub token.

The admin secret is not included in this repository. Do not put either token in
client-side code or commit them.

## Register an application

Send an authenticated request to `POST /api/v1/admin/apps`:

```json
{
  "app_id": "buku-tamu",
  "name": "Buku Tamu Digital",
  "repository": "buku-tamu"
}
```

Use `Authorization: Bearer <REGISTRY_ADMIN_TOKEN>` and
`Content-Type: application/json`. The relay returns an `app_key` once. Save it
in the application's **server-side** secret store. The relay stores only its
SHA-256 hash. The destination is always `wnr-code/<repository>`.

`GET /api/v1/admin/apps` lists registered app IDs and repository mappings; it
does not return credentials.

## Submit a report

Send a server-to-server `POST /api/v1/report` with:

```http
Content-Type: application/json
X-App-ID: buku-tamu
X-App-Key: <app_key>
Idempotency-Key: <unique-id-for-this-report>
```

```json
{
  "type": "bug",
  "title": "Gagal menyimpan data tamu",
  "description": "Data tidak tersimpan setelah tombol diklik.",
  "app_version": "1.2.0",
  "platform": "web",
  "metadata": {}
}
```

Supported `type` values: `bug`, `error`, `crash`, `feature_request`, `security`,
`performance`, and `other`. Reports are size-limited and create an Issue in the
registered repository. Reuse the same idempotency key when retrying the same
report. D1 reserves each idempotency key with a unique constraint, preventing
simultaneous duplicate submissions. Records expire after 30 days.

The API is intended for server-to-server use. Do not embed `app_key` in a
browser bundle or mobile application; those credentials can be extracted. Route
browser/mobile submissions through an authenticated application backend.

`GET /health` returns a basic health response. The relay does not yet configure
GitHub Issue Types or custom Issue Fields; report type and app metadata are
included in the Issue title/body.
