# Firestore Security Specification — AL Tawi Travels

## 1. Data Invariants
1. **Default-Deny Baseline**: Any collection or subcollection not explicitly matched under `/databases/{database}/documents` is denied for all reads and writes.
2. **Admin Authorization Integrity**: Only verified admins—either the bootstrapped admin email (`efastqa@gmail.com` with `request.auth.token.email_verified == true`) or a user with an existing `/admins/{request.auth.uid}` document (with `request.auth.token.email_verified == true`)—can write to `/vacancies` or `/offers`, or read/update/delete `/inquiries`.
3. **Author Identity Integrity**: Every `/vacancies` and `/offers` document created must carry `authorUid == request.auth.uid`, and `authorUid` and `createdAt` are immutable once created.
4. **PII Isolation on `/inquiries`**: Visitor inquiries contain `fullName`, `phone`, and `email`. Public `get`, `list`, `update`, and `delete` on `/inquiries` are strictly forbidden; only verified admins may read, update status, or delete inquiries.
5. **State Machine Integrity on `/inquiries`**: Newly created inquiries must start with `status == 'new'` and `createdAt == request.time`. Only admins may transition `status` between `'new'`, `'contacted'`, and `'resolved'`, with `updatedAt == request.time`.
6. **Strict Schema & Bounds**: Every write validates `keys().hasAll(...)` and `keys().hasOnly(...)` (no shadow fields), string `.size()` bounds, and path ID format `^[a-zA-Z0-9_-]+$` (`<= 128` chars).

## 2. The "Dirty Dozen" Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Vacancy Write**: Unauthenticated client attempts `create` on `/vacancies/vac-1`.
2. **Non-Admin Verified User Vacancy Write**: Signed-in non-admin user (`user@example.com`) attempts `create` on `/vacancies/vac-2`.
3. **Unverified Admin Email Spoof**: Signed-in user with `email: 'efastqa@gmail.com'` and `email_verified: false` attempts `read` on `/inquiries/inq-1`.
4. **Shadow Field Injection on Vacancy**: Admin attempts `create` on `/vacancies/vac-3` with extra ghost field `isFeatured: true`.
5. **Author UID Spoofing on Offer**: Admin attempts `create` on `/offers/off-1` with `authorUid: 'someone-else'`.
6. **Timestamp Forgery on Inquiry**: Visitor attempts `create` on `/inquiries/inq-2` with client-supplied `createdAt` != `request.time`.
7. **State Shortcutting on Inquiry Create**: Visitor attempts `create` on `/inquiries/inq-3` with `status: 'resolved'`.
8. **Resource Exhaustion / ID Poisoning**: Visitor attempts `create` on `/inquiries/bad$id..!` or a 200-char document ID.
9. **PII Blanket Read / List Leak**: Non-admin signed-in user attempts `get` or `list` on `/inquiries`.
10. **PII Update Escalation**: Non-admin user attempts `update` on `/inquiries/inq-1` to change `status: 'resolved'`.
11. **Immutable Field Mutation**: Admin attempts `update` on `/vacancies/vac-1` changing `createdAt` or `authorUid`.
12. **Self-Assigned Admin Escalation**: Regular user attempts `create` on `/admins/{uid}` with `{ email: 'attacker@example.com', role: 'admin' }`.
