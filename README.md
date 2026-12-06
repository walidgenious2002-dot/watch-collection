# Watch Collection

React + Vite + Tailwind CSS + Firebase Authentication (custom email rule) + Firestore diye banano SPA.

## Features
- Register/Login shudhu allowed email diye: **@ac.bd** (subdomain o cholbe, jemon `student@iiuc.ac.bd`) ar **@gmail.com**
- **Email verification**: verify na korle watch page e dhoka jay na
- Google login (optional): ekoi domain + verified rule, onno domain hole sign out kore error dey
- Watch collection, search, brand filter, price sort, details page
- **Favourites Firestore e save hoy** (collection: `favorites`), protita user shudhu nijerta dekhe
- Firestore Security Rules: login + verified email + @ac.bd + document ownership
- Deploy: Vercel (`vercel.json` e SPA rewrite ache)

## Custom email rule kothay
| Jaygay | Ki kore |
|---|---|
| `src/utils/email.js` | `isAllowedEmail()` domain check |
| `src/utils/validation.js` | Form e error message |
| `src/context/AuthProvider.jsx` | Register/login/Google er por abar check, `sendEmailVerification` |
| `src/components/RouteGuards.jsx` | Verified na hole `/verify-email` e pathay |
| `firestore.rules` | Server side e abar check (UI bypass korleo kaj korbe na) |

## Firestore data
Collection `favorites`, document id = `{userId}_{watchId}`

| Field | Type |
|---|---|
| userId | String (Firebase UID) |
| watchId | String |
| createdAt | Timestamp |

## Chalanor niyom
Node.js 22.12+ lagbe.

```bash
npm install
copy .env.example .env
notepad .env
npm run dev
```
Browser e http://localhost:5173

## Firebase setup
1. Firebase Console > project > **Authentication > Sign-in method**: **Email/Password** ar **Google** enable.
2. **Firestore Database > Create database** (production mode, kache region, jemon `asia-south1`).
3. **Firestore Database > Rules**: `firestore.rules` file er sob lekha paste kore **Publish**.
4. **Project settings > Your apps > Web app** theke 4 ta value `.env` e boshan:
```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_APP_ID=
VITE_ALLOWED_EMAIL_DOMAIN=ac.bd,gmail.com
```
5. Live site e deploy korle **Authentication > Settings > Authorized domains** e oi domain add korun.

`.env` file GitHub e jabe na (`.gitignore` e ache). Shudhu `.env.example` thake.

## Test korte
@ac.bd email dorkar. Verification email spam folder e jete pare. Sudhu @ac.bd rakhte chaile `.env` e `VITE_ALLOWED_EMAIL_DOMAIN=ac.bd` din ar `firestore.rules` theke `|gmail[.]com` ongsho muche Publish korun.

## Deploy (Vercel)
1. GitHub e push, Vercel e Import
2. Environment Variables e upore 5 ta value din
3. Deploy er por domain Firebase Authorized domains e add korun

## Folder structure
```
src/
  data/         watches.js
  components/   WatchCard, HeartButton, WatchImage, route guards...
  context/      AuthProvider (register, login, Google, verify)
  hooks/        useAuth, useForm, useFavorites (Firestore)
  pages/        Watches, WatchDetails, Login, Register, VerifyEmail, NotFound
  utils/        email rule, validation, auth errors
firestore.rules
```
