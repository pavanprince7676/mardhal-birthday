# Mardhal 20th Birthday Website ❤️

## Run

1. Install Node.js.
2. Open this folder in VS Code.
3. Run:

```bash
npm install
npm run dev
```

4. Open the Vite URL shown in the terminal.

## Local mode

The public page works without Firebase. Content is saved in browser localStorage.

## Cloud media

The Admin panel can upload photos/videos to Cloudinary if you add:

- VITE_CLOUDINARY_CLOUD_NAME
- VITE_CLOUDINARY_UPLOAD_PRESET

Use an unsigned upload preset configured for the appropriate upload folder.

## Firebase

Firebase config placeholders are included in `.env.example`. Rename it to `.env` and add your Firebase web-app values if you want to extend this into a cloud database/auth architecture.

## Admin

Default demo admin password is `mardhal20`.

For a real deployment, set `VITE_ADMIN_PASSWORD` only as a basic UI gate. Do not treat a frontend environment variable as secure authentication. Use Firebase Authentication and Firestore Security Rules for real private administration.

## Important

Do not upload copyrighted music unless you have permission to use it.