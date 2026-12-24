# Nouriva Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **User Isolation**: Every profile (`/users/{userId}`) and subcollection (`/users/{userId}/meals/{mealId}`, `workouts`, `weightLogs`, `reminders`, `savedRecipes`) is strictly owned by `{userId}` matching `request.auth.uid`.
2. **Email Verification Gate**: All authenticated write operations require `request.auth.token.email_verified == true`.
3. **Immutable Ownership & Timestamps**: `uid` / `userId` and `createdAt` cannot be changed after creation (`incoming().createdAt == existing().createdAt` and `incoming().userId == existing().userId`). `createdAt` and `updatedAt` must equal `request.time`.
4. **Strict Payload Boundaries**: Every document requires exact `hasAll` / `hasOnly` field checks, string `.size()` limits, bounded numeric ranges (e.g., weight `25..350`, calories `0..10000`), and bounded array lengths (`<= 25`).
5. **Path ID Hardening**: Single-document operations validate `isValidId()` (`^[a-zA-Z0-9_\\-]+$`, length `<= 128`).

## 2. Adversarial "Dirty Dozen" Payloads (Must Return PERMISSION_DENIED)
1. **Cross-User Read**: Signed-in user `uid_A` attempts `get` on `/users/uid_B/meals/m1`.
2. **Cross-User List**: Signed-in user `uid_A` attempts `list` on `/users/uid_B/weightLogs`.
3. **Spoofed Owner on Create**: User `uid_A` creates `/users/uid_A/meals/m1` with `userId: "uid_B"`.
4. **Unverified Email Write**: User with `email_verified: false` attempts to create `/users/uid_A`.
5. **Ghost/Shadow Field**: User creates `/users/uid_A/meals/m1` with extra field `isAdmin: true`.
6. **Client-Forged Timestamp**: User creates `/users/uid_A/weightLogs/w1` with `createdAt` not equal to `request.time`.
7. **Immutable Field Tamper**: User updates `/users/uid_A/meals/m1` attempting to mutate `createdAt` or `userId`.
8. **ID Poisoning**: User writes `/users/uid_A/meals/invalid!@#id` violating `^[a-zA-Z0-9_\\-]+$`.
9. **Denial-of-Wallet String Bloat**: User writes `name` with 2,000 characters (`> 120`).
10. **Negative / Unrealistic Numeric Poisoning**: User writes `weightKg: -50` or `calories: 999999`.
11. **Unbounded Array Injection**: User writes `ingredients` array with 100 elements (`> 25`).
12. **Blanket Root Write**: User writes to an undeclared top-level collection `/admin/config`.
