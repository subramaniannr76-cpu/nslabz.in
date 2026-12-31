# NS labz.in — Security Specification & Dirty Dozen Test Matrix

## Data Invariants
1. Every document in `/apps/{appId}` and `/updates/{updateId}` can only be created, updated, or deleted by a verified admin (`email_verified == true`).
2. Every `/feedback/{feedbackId}` document created by a user must bind `authorUid == request.auth.uid`, start with `status == 'pending'`, reference `'general'` or an existing `/apps/{appId}` document, and use `request.time`.
3. Non-admin users can NEVER self-approve feedback, read pending/archived feedback belonging to others, or assign themselves admin roles under `/admins/{uid}`.
4. User PII (`email`) is isolated under `/users/{userId}/private/info` and readable only by the owning verified user or admin.

## Dirty Dozen Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated app write**: Guest tries creating `/apps/hack-app`.
2. **Spoofed admin email**: Signed-in user with `email_verified: false` tries updating `/apps/woodcut-pro-cnc`.
3. **Self-assigned admin**: User writes `/admins/<own-uid>` with `{ role: "super_admin" }`.
4. **Shadow field on feedback**: User includes `isVerified: true` on `/feedback/fb-shadow`.
5. **Self-approval on feedback create**: User creates feedback with `status: "approved"`.
6. **Self-approval on feedback update**: Owner updates pending feedback `status` to `"approved"`.
7. **Forged authorUid**: User creates feedback with `authorUid: "someone-else"`.
8. **Orphan app reference**: User submits feedback with non-existent `appId: "missing-app"`.
9. **Spoofed timestamp**: User supplies past timestamp instead of `request.time`.
10. **1MB string poisoning**: User submits `message` exceeding 1,000 characters or invalid `rating: 99`.
11. **ID poisoning**: Request targets doc ID containing spaces/special symbols or >128 chars.
12. **PII cross-user read**: Authenticated User A tries reading `/users/userB/private/info`.
