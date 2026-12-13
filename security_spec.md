# 99 Club Firestore Security Specification

## Data Invariants
1. **Default-Deny Baseline**: Every unspecified document path is denied (`allow read, write: if false`).
2. **PII Isolation**: `/users/{userId}` contains mobile numbers and wallet balances; `get` and `list` are strictly restricted to the owning UID (`userId == request.auth.uid`) or a verified admin (`isAdmin()`).
3. **Strict Admin Verification**: Bootstrapped admin email (`bobadeomkarob@gmail.com`) MUST also satisfy `request.auth.token.email_verified == true`. Non-admins cannot create or edit `/admins/{adminUid}`, `/giftCodes/{codeId}`, `/wingoOverrides/{overrideId}`, or `/siteSettings/{settingId}`.
4. **Transaction Integrity & Terminal State Locking**:
   - Regular users can only create `/transactions/{txId}` with `ownerUid == request.auth.uid` and `status == 'pending'`.
   - Regular users cannot approve/reject transactions or mutate `amount`, `ownerUid`, `type`, or `createdAt`.
   - Once a transaction reaches terminal status (`approved` or `rejected`), only an admin can override it.
5. **Anti-Update-Gap & Strict Timestamps**:
   - Every `create` validates exact required and allowed keys (`hasAll` + `hasOnly`), string length bounds, ID regex (`^[a-zA-Z0-9_\-]+$`), and `createdAt == request.time`.
   - Every `update` validates `isValid[Entity](incoming())`, `updatedAt == request.time`, immutable fields (`createdAt`, `ownerUid`, `uid`), and explicit `affectedKeys().hasOnly(...)`.

## Dirty Dozen Adversarial Payloads (All Must Fail with PERMISSION_DENIED)
1. **Unauthenticated Read**: `GET /users/10001` without auth -> Denied.
2. **Cross-User PII Leak**: Authenticated user A reads `GET /users/userB` -> Denied.
3. **Blanket User Scrape**: Authenticated non-admin executes `LIST /users` without owner filter -> Denied.
4. **Self-Assigned Admin**: Non-admin executes `CREATE /admins/{myUid}` with `{ role: 'super_admin' }` -> Denied.
5. **Email Spoofing**: Token with `email: 'bobadeomkarob@gmail.com'` and `email_verified: false` reads `/wingoOverrides/1_2026` -> Denied.
6. **Shadow Field Injection**: User creates `/transactions/DEP-999` including extra field `isAdminApproved: true` -> Denied by `hasOnly`.
7. **State Shortcutting**: User creates `/transactions/DEP-998` with `status: 'approved'` -> Denied.
8. **Balance Tampering**: User updates own `/users/{uid}` modifying `balance` or `status` -> Denied by `affectedKeys().hasOnly(['nickName', 'updatedAt'])`.
9. **Owner Hijacking**: User creates `/transactions/DEP-997` with `ownerUid: 'otherUser'` -> Denied.
10. **ID Poisoning**: Creating `/transactions/` with 500-char ID or invalid chars (`../evil`) -> Denied by `isValidId`.
11. **Timestamp Forgery**: Creating `/transactions/DEP-996` with client-supplied `createdAt != request.time` -> Denied.
12. **WinGo Manipulation by Player**: Non-admin writes `/wingoOverrides/1_20261212100010001` with `{ digit: 7 }` -> Denied.
