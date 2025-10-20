# GoDaddy GitHub Repositories

A React application to browse and explore GoDaddy's open source repositories from GitHub.

## Features

- 📋 View all GoDaddy public repositories
- 🔍 Detailed repository information (forks, issues, watchers)
- ⚡ Virtualized scrolling for optimal performance
- 📱 Fully responsive design
- 🎨 Modern UI with smooth animations

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher recommended)
- npm or yarn

### Steps to Run

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd godaddy-repos
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Testing

### Run Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

### Test Structure

Tests are located in `src/components/__tests__/` directory:
- `RepoItem.test.jsx` - Tests for individual repository card component
- `RepoList.test.jsx` - Tests for repository list with virtualization
- `RepoDetails.test.jsx` - Tests for detailed repository view

All components are tested for:
- Rendering with various props and states
- User interactions (clicks, navigation)
- Error handling and edge cases
- Loading states and empty states

## Library Choices

### Core Libraries

- **React 19** - Latest React version with improved performance and new features for building the UI
- **Vite** - Lightning-fast build tool and dev server, chosen for superior development experience and faster hot module replacement compared to CRA
- **React Router v7** - For client-side routing with lazy loading support, enabling code splitting and faster initial loads

### UI & Styling

- **React Bootstrap** - Pre-built components (Modal, Spinner) for quick UI development without custom styling everything from scratch
- **React Virtuoso** - Efficient virtualized list rendering for handling large repository lists without performance degradation; only renders visible items

### Data Fetching

- **Axios** - Promise-based HTTP client with better error handling and interceptor support compared to fetch API

### Configuration

- **dotenv** - Environment variable management for secure API configuration and different deployment environments

### Testing

- **Jest** - Comprehensive JavaScript testing framework with excellent React support, snapshot testing, and code coverage
- **React Testing Library** - User-centric testing utilities that encourage good testing practices by testing components from the user's perspective
- **@testing-library/user-event** - Advanced simulation of user interactions for more realistic test scenarios

## Project Structure

```
src/
├── api/
│   └── github.js          # GitHub API integration
├── components/
│   ├── __tests__/         # Test files for components
│   │   ├── RepoDetails.test.jsx
│   │   ├── RepoItem.test.jsx
│   │   └── RepoList.test.jsx
│   ├── common/
│   │   ├── ErrorModal.jsx # Reusable error display
│   │   ├── Layout.jsx     # Page layout wrapper
│   │   ├── LazyWrapper.jsx # Suspense wrapper for lazy loading
│   │   ├── Loading.jsx    # Loading spinner component
│   │   └── constants.js   # Shared constant strings
│   ├── RepoDetails.jsx    # Repository detail view
│   ├── RepoItem.jsx       # Individual repo card
│   └── RepoList.jsx       # Main list view with virtualization
├── hooks/
│   └── useApi.js          # Custom hook for API calls
├── routes/
│   └── AppRoutes.jsx      # Route configuration
├── setupTests.js          # Test configuration and polyfills
├── App.jsx                # Main app component
├── App.css                # Global styles
└── main.jsx               # React entry point
```

## API Information

This application uses the public GitHub API:
- **Base URL**: `https://api.github.com`
- **Endpoints Used**:
  - `/orgs/godaddy/repos` - Fetch all GoDaddy repositories
  - `/repos/godaddy/{repoName}` - Fetch specific repository details

No authentication required for basic usage, but GitHub API has rate limits (60 requests/hour for unauthenticated requests).

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Edge (latest)

---

Built with ❤️ using React and Vite