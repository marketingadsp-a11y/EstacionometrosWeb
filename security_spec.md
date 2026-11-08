# Security Specification — OPD Estacionómetros Zapotlán (`estacionometros-web`)

## 1. Data Invariants
1. **Public Read-Only Portal Config (`/portal_config/{configId}`)**:
   - Single-document `get` access is permitted for public visitors so the portal renders official tariffs, 26 rubros, and Artículo 8 documents.
   - `list` and `delete` operations are strictly forbidden (`allow list, delete: if false;`).
   - `create` and `update` require that the one-time administrator account `/admin_accounts/primary` already exists and that `incoming().updatedByUsername == get(/databases/$(database)/documents/admin_accounts/primary).data.username`, along with strict schema validation (`isValidPortalConfig(incoming())`), immutable `createdAt`, and server timestamp `updatedAt == request.time`.
2. **One-Time Administrator Registration (`/admin_accounts/{accountId}`)**:
   - Only document ID `accountId == 'primary'` is valid.
   - `create` is allowed ONLY when `/admin_accounts/primary` does not yet exist (`allow create` only triggers when the document does not exist), enforcing `isValidAdminAccount(incoming())` (salted SHA-256 hex digest of 64 lowercase hex characters, random hex salt, valid username, and `createdAt == request.time && updatedAt == request.time`).
   - Once created, `update`, `delete`, and `list` are strictly forbidden (`allow update, delete, list: if false;`), guaranteeing the administrator can only be registered once.

## 2. The "Dirty Dozen" Payloads
1. **Shadow Field Injection on PortalConfig**: `{ ...validPortalConfig, isSuperAdmin: true }` -> Rejected by `hasOnly`.
2. **Oversized `version` string**: `{ ...validPortalConfig, version: "x".repeat(100) }` -> Rejected by `size() <= 32`.
3. **Unregistered `updatedByUsername`**: `{ ...validPortalConfig, updatedByUsername: "hacker" }` -> Rejected because it does not match `/admin_accounts/primary.data.username`.
4. **Client-Spoofed `createdAt` on Create**: `{ ...validPortalConfig, createdAt: Timestamp.fromMillis(1000) }` -> Rejected by `incoming().createdAt == request.time`.
5. **Mutating Immutable `createdAt` on Update**: `{ ...validPortalConfig, createdAt: request.time }` -> Rejected by `incoming().createdAt == existing().createdAt`.
6. **Oversized `customSections` Array (> 50 items)**: `{ ...validPortalConfig, customSections: new Array(51).fill({}) }` -> Rejected by `data.customSections.size() <= 50`.
7. **Invalid `customSections` Element Type**: `{ ...validPortalConfig, customSections: ["not-a-map"] }` -> Rejected by `data.customSections[0] is map`.
8. **Overwriting Existing Admin Account (`update` on `/admin_accounts/primary`)**: `{ username: "attacker", ... }` -> Rejected by `allow update: if false`.
9. **Creating Secondary Admin Document (`/admin_accounts/secondary`)**: `{ username: "attacker", ... }` -> Rejected by `accountId == 'primary'`.
10. **Plaintext or Invalid Password Hash on `/admin_accounts/primary`**: `{ username: "admin", passwordHash: "123456", salt: "abcd" }` -> Rejected by `passwordHash.size() == 64 && passwordHash.matches('^[a-f0-9]{64}$')`.
11. **Deleting `/portal_config/main` or `/admin_accounts/primary`**: `deleteDoc(...)` -> Rejected by `allow delete: if false`.
12. **Listing `/admin_accounts` Collection**: `getDocs(collection(db, 'admin_accounts'))` -> Rejected by `allow list: if false`.
