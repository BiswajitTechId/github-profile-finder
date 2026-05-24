# GitHub Profile Finder

A modern and responsive React web application that fetches real-time GitHub user data using the GitHub REST API.

## Features

- Search GitHub users by username
- Fetch real GitHub profile data
- Display:
  - Profile image
  - Name & bio
  - Followers & following
  - Public repositories
  - Public gists
  - Company & location
- View top repositories sorted by stars
- Recent search history using LocalStorage
- Clear search history functionality
- Debounced API requests
- Loading spinner & error handling
- Responsive UI
- Sticky footer
- Smooth animations using Framer Motion

---

## Tech Stack

- React.js
- Vite
- Tailwind CSS
- Axios
- Framer Motion
- GitHub REST API

---

## GitHub API Used

### User Profile API

```bash
https://api.github.com/users/{username}
```

### User Repository API

```bash
https://api.github.com/users/{username}/repos
```

---

## Installation & Setup

### Clone Repository

```bash
git clone https://github.com/yourusername/github-profile-finder.git
```

### Navigate to Project

```bash
cd github-profile-finder
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

The app will run on:

```bash
http://localhost:5173
```

---

## Build for Production

```bash
npm run build
```

---

## Project Structure

```bash
src/
│
├── components/
│   ├── Loader.jsx
│   ├── ProfileCard.jsx
│   ├── RepoCard.jsx
│   └── SearchHistory.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## Functionalities Implemented

- Real-time GitHub API integration
- Dynamic profile rendering
- Repository listing
- Debounced search optimization
- Persistent search history
- Sticky footer implementation
- Responsive design for all devices
- Component-based architecture

---

## Future Improvements

- Dark/Light theme toggle
- Pagination for repositories
- GitHub contribution graph
- Repository language analytics
- OAuth authentication
- Profile sharing functionality

---

## Author

Biswajit Panda

- GitHub: https://github.com/yourusername
- LinkedIn: https://linkedin.com/in/yourusername

---

## License

This project is open source and available under the MIT License.