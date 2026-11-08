# Security Specification — OPD Estacionómetros Zapotlán (`estacionometros-web`)

## 1. Data Invariants
1. **Default-Deny Global Gate**: Every unmatched path is strictly denied (`allow read, write: if false;`).
2. **Public Single-Document Read Only (`portal_config/{configId}`)**: Public citizens visiting `/`, `/servicios`, `/transparencia`, `/fotos-de-apoyos`, and `/contacto` may perform `get` on `/portal_config/{configId}` when `isValidId(configId)` holds. Collection-wide `list` queries are strictly forbidden (`allow list: if false;`).
3. **Strict Admin-Only Mutations**: Creating or updating `/portal_config/{configId}` requires a verified authenticated administrator (`request.auth != null && request.auth.token.email_verified == true` and either bootstrapped owner email `CRMoranB@gmail.com` or existence of `/databases/$(database)/documents/admins/$(request.auth.uid)`).
4. **Anti-Update-Gap & Schema Integrity**: Both `create` and `update` on `/portal_config/{configId}` must pass `isValidPortalConfig(incoming())`, enforcing exact key allowlists (`hasAll` + `hasOnly`), string length bounds, map key count bounds, bounded `customSections` list (`<= 50`), and `updatedByUid == request.auth.uid`.
5. **Temporal & Immutable Invariants**: `createdAt` must equal `request.time` on `create` and remain strictly immutable (`incoming().createdAt == existing().createdAt`) on `update`. `updatedAt` must always equal `request.time`.

## 2. The "Dirty Dozen" Payloads
1. **Unauthenticated Write**: `auth = null` attempting `create` on `/portal_config/main` -> `PERMISSION_DENIED`.
2. **Unverified Email Spoof**: `auth = { uid: 'u1', token: { email: 'CRMoranB@gmail.com', email_verified: false } }` attempting `update` on `/portal_config/main` -> `PERMISSION_DENIED`.
3. **Non-Admin Authenticated User Write**: `auth = { uid: 'attacker1', token: { email: 'user@example.com', email_verified: true } }` attempting `update` on `/portal_config/main` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection**: Admin sending `isVerified: true` or `extraField: 'hack'` in `/portal_config/main` -> `PERMISSION_DENIED` (blocked by `hasOnly`).
5. **Identity Spoofing (`updatedByUid`)**: Admin sending `updatedByUid: 'someone_else'` when `request.auth.uid == 'admin1'` -> `PERMISSION_DENIED`.
6. **Timestamp Forgery on Create**: Admin setting `createdAt` to a past/future timestamp instead of `request.time` -> `PERMISSION_DENIED`.
7. **Immortal Field Mutation (`createdAt`)**: Admin changing `createdAt` during an `update` on `/portal_config/main` -> `PERMISSION_DENIED`.
8. **Value Poisoning (`version` oversized)**: Admin sending a 5,000-character string in `version` (exceeding `size() <= 32`) -> `PERMISSION_DENIED`.
9. **Unbounded Array Poisoning (`customSections`)**: Admin sending 60 items in `customSections` (exceeding `size() <= 50`) or non-map elements -> `PERMISSION_DENIED`.
10. **ID Poisoning Attack**: Request targeting `/portal_config/invalid$id!with*bad*chars` -> `PERMISSION_DENIED` (blocked by `isValidId`).
11. **Self-Assigned Admin Escalation**: Non-admin user attempting to `create` `/admins/attacker1` with `{ uid: 'attacker1', role: 'admin' }` -> `PERMISSION_DENIED`.
12. **Deletion of Portal Config**: Even an admin attempting `delete` on `/portal_config/main` -> `PERMISSION_DENIED`.
