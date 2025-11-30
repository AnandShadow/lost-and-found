# Campus Lost & Found

A minimal React + Vite web application for students to post and find lost or found items on campus. Built with Firebase Firestore and Storage.

## Features

- **Post Items**: Add lost or found items with title, description, location, contact info, and optional image
- **Browse Items**: View all open listings with filtering (Lost/Found/All) and search functionality
- **Item Details**: View full item information and mark items as returned
- **Mobile Responsive**: Works on all device sizes

## Tech Stack

- **Frontend**: React 18 + Vite
- **Database**: Firebase Firestore
- **Storage**: Firebase Storage
- **Routing**: React Router DOM

## Setup Instructions

### 1. Create the project (if starting fresh)

```bash
npm create vite@latest lost-found -- --template react
cd lost-found
```

### 2. Install dependencies

```bash
npm install
npm install firebase react-router-dom
```

### 3. Configure Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use existing)
3. Enable **Firestore Database** (Start in test mode for development)
4. Enable **Storage** (Start in test mode for development)
5. Go to Project Settings > General > Your apps > Web app
6. Copy the config object and paste it in `src/firebase.js`

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 4. Firebase Security Rules (Development)

**Firestore Rules** (for development only - lock down for production):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /items/{item} {
      allow read, write: if true;
    }
  }
}
```

**Storage Rules** (for development only):
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /items/{itemId} {
      allow read, write: if true;
    }
  }
}
```

⚠️ **Important**: These are permissive rules for development. Implement proper authentication and restrict rules before deploying to production.

### 5. Run the app

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Usage

1. **Add an Item**: Click "Add Item" in the header, fill out the form (title and contact are required), optionally add an image, and submit.

2. **Browse Items**: The home page shows all open items. Use the search bar to filter by title/description, or use the dropdown to filter by Lost/Found.

3. **View Details**: Click any item card to see full details including description, location, contact info, and posting date.

4. **Mark as Returned**: On the item details page, click "Mark as Returned" to update the status. The item will no longer appear in the open listings.

## Project Structure

```
lost-found/
├── src/
│   ├── main.jsx          # React entry point
│   ├── App.jsx           # App component with routes
│   ├── firebase.js       # Firebase configuration
│   ├── styles.css        # Global styles
│   ├── pages/
│   │   ├── Home.jsx      # Item listing with filters
│   │   ├── AddItem.jsx   # Form to add new items
│   │   └── ItemDetails.jsx # Single item view
│   └── components/
│       ├── ItemCard.jsx  # Item preview card
│       └── Header.jsx    # Navigation header
├── package.json
└── README.md
```

## License

MIT
