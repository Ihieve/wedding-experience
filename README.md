# Wedding Experience 💍

An interactive wedding website built so guests can do more than read the details: they can count down to the day, browse photos, take pictures and leave a message.

**Live site:** https://blessdeon2026.vercel.app

## Features

- **Countdown** to the ceremony
- **Our Story**: a couple's story, told section by section
- **Photo gallery** with a full-screen lightbox
- **Wedding camera and memories**: guests capture and share moments
- **Live guestbook**: guests leave a name and message, saved to Firebase Firestore
- Smooth animations with Framer Motion, and a layout that works on phones first

## Built with

Next.js · React · TypeScript · Tailwind CSS · Framer Motion · Firebase (Firestore)

## Run it locally

```bash
yarn install
cp .env.example .env.local   # add your Firebase project values
yarn dev
```

Then open http://localhost:3000.

Guestbook setup and Firestore security rules are explained in [GUESTBOOK_SETUP.md](GUESTBOOK_SETUP.md).
