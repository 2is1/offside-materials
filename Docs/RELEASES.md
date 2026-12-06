# Release configuration

Edit the root `versions.json` and `updates.txt`, then run:

```sh
node scripts/sync-release.cjs
node scripts/sync-release.cjs --check
```

The script synchronizes the copies bundled with each application, package versions,
Android version name/code, and iOS marketing/build versions. Deploy the backend's
`versions.json` and `updates.txt` with its compiled application so installed clients
can discover newer releases. Release acknowledgements identify both versions and
the authenticated user/platform; a newer web or mobile release triggers a fresh notice.

Use increasing stable semantic versions. The native build number encodes
`major * 1,000,000 + minor * 1,000 + patch` (minimum 1).

Feature integration checks can be run after compiling the backend:

```sh
node scripts/verify-task5.cjs
```

They require the backend's PostgreSQL configuration and an installed Chromium
browser. The checks create and remove their own isolated database schema, capture
real RTL PDF/JPG reports in `.task5-verification`, and disable external push delivery.
Use `--serve` to keep that disposable fixture running on port 3000 for browser QA;
enter `q` to shut it down and clean up. Native push delivery and platform share
sheets also require provisioned devices and the Firebase/APNs setup in the mobile README.
