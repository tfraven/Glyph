# Glyph REST API

The Vite site remains a static Firebase Hosting app. Hosting rewrites `/api/**` to the `glyph-api` Cloud Run service; the Android app calls the same HTTPS paths and sends a Firebase Auth ID token. The API verifies each user token with Firebase Admin and performs trusted mutations in Firestore. Firestore listeners in Android remain in place for realtime read updates.

## Local build

```powershell
npm ci
npm run build
npm start
```

Set `FIREBASE_PROJECT_ID=glyph-48c66` and use Application Default Credentials for local API testing. Do not place a service-account JSON key in this repository.

## Deploy

Cloud Run must be deployed before Firebase Hosting can apply its rewrite. From the `api` directory, build and deploy the container to `us-central1` in project `glyph-48c66`. Keep the service's maximum instance count bounded. Configure `FIREBASE_PROJECT_ID=glyph-48c66` on the service. The service needs an attached runtime service account with Firestore read/write access and permission to call the Google Play Developer API.

After deployment, use the Cloud Run service URL as the OIDC audience for internal jobs and as the OIDC audience for the Google Play RTDN push subscription. Set these service environment variables:

- `SCHEDULER_OIDC_AUDIENCE`: exact Cloud Run service URL.
- `SCHEDULER_SERVICE_ACCOUNT`: email of the service account used by Cloud Scheduler.
- `PLAY_RTDN_OIDC_AUDIENCE`: audience configured on the Pub/Sub push subscription.
- `PLAY_RTDN_SERVICE_ACCOUNT`: email configured for authenticated Pub/Sub push.

Create one Cloud Scheduler HTTP job that POSTs to `${SERVICE_URL}/api/internal/reconcile` every minute and includes an OIDC token for the configured scheduler service account. Configure Google Play Real-time Developer Notifications to push to `${SERVICE_URL}/api/billing/play-notifications` with the configured RTDN service account and audience. These jobs preserve stale-round settlement and subscription renewal/revocation handling that were previously event-driven/scheduled Cloud Functions.

Once `glyph-api` exists in `us-central1`, deploy the existing Hosting site from the project root. The `/api/**` rewrite is ordered before the current SPA fallback.

## REST routes

- `POST /api/social/username`
- `POST /api/social/friend-requests`
- `PATCH /api/social/friend-requests/:senderUid/response`
- `DELETE /api/social/friends/:friendUid`
- `PUT /api/social/blocks/:targetUid`
- `PUT /api/social/presence`
- `POST /api/matches/lobbies`
- `POST /api/matches/duel-challenges`
- `PATCH /api/matches/duel-challenges/:challengeId/response`
- `POST|PUT /api/matches/:matchId/{join|ready|start|guesses|expire|leave|advance}`
- `POST /api/billing/verify`
- Authenticated service-only: `POST /api/internal/reconcile` and `POST /api/billing/play-notifications`

All player routes require `Authorization: Bearer <Firebase ID token>`. The API never trusts a uid supplied in the JSON body.
