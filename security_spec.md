# Security Specification — GLC Arabic Firestore Rules

## 1. Data Invariants
1. **Identity & Email Verification**: All user profile, progress, Word Bank, and community write operations require an authenticated Google user with `request.auth.token.email_verified == true`.
2. **Strict PII Isolation**: `users/{userId}` holds `email` and personal profile data; `get`, `create`, `update`, and `delete` are restricted strictly to `request.auth.uid == userId`. No `list` query is permitted on `/users`.
3. **Master Gate on Subcollections**: Writes and reads under `/users/{userId}/courseProgress/{courseId}` and `/users/{userId}/wordBank/{wordId}` verify parent `/users/{userId}` ownership (`get(...).data.uid == userId` on create/update) and require `userId == request.auth.uid`.
4. **Immutable Ownership & Timestamps**: `uid`, `userId`, `authorId`, `courseId`, `postId`, and `createdAt` cannot be modified after creation. All `createdAt` and `updatedAt` timestamps must equal `request.time`.
5. **Bounded Types & Strict Keys**: Every collection validates `keys().hasAll(...) && keys().hasOnly(...)` on create, `affectedKeys().hasOnly(...)` on update, regex-checked IDs (`^[a-zA-Z0-9_\-]+$`, max 128 chars), bounded strings, and bounded arrays (`completedLessonIds.size() <= 50`).
6. **Public Community Read Hygiene**: `/communityPosts/{postId}` stores only public display name (`authorName`, never email/PII) and enforces `visibility == 'public'` on `list` queries so rules never delegate filtering to the client.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Unauthenticated Profile Read**: `GET /users/userA` with `auth: null`.
2. **Cross-User PII Snooping**: `GET /users/userA` signed in as `userB`.
3. **Directory Enumeration**: `LIST /users` signed in as `userA`.
4. **Unverified Email Write**: `CREATE /users/userA` with `auth.uid == 'userA'` and `auth.token.email_verified == false`.
5. **Shadow / Ghost Field Injection**: `CREATE /users/userA` including extra field `isAdmin: true`.
6. **Identity Spoofing on Word Bank**: `CREATE /users/userA/wordBank/sw-1` with `userId: 'userB'` while signed in as `userA`.
7. **Orphaned Subcollection Write**: `CREATE /users/userA/wordBank/sw-1` when `/users/userA` parent document does not exist.
8. **ID Poisoning**: `CREATE /users/userA/wordBank/bad..id$!` with invalid characters or >128 chars.
9. **Client-Forged Timestamp**: `CREATE /users/userA` with `createdAt: "2020-01-01T00:00:00Z"` instead of server `request.time`.
10. **Immutable Owner Mutation**: `UPDATE /users/userA/courseProgress/c1` attempting to alter `userId` or `createdAt`.
11. **Unbounded Array Exhaustion**: `CREATE /users/userA/courseProgress/c1` with 51 items in `completedLessonIds` (exceeds max 50).
12. **Cross-User Community Post Tampering**: `UPDATE /communityPosts/post1` or `DELETE /communityPosts/post1` by `userB` when `authorId == 'userA'`.
