import React, { Suspense, useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import ProtectedRoute from './components/layout/ProtectedRoute/ProtectedRoute.jsx'

const ROUTE_META = {
  '/home':        { title: 'Home – MovieVerse',        description: 'Discover trending movies, TV shows, and featured picks on MovieVerse.' },
  '/movies':      { title: 'Movies – MovieVerse',      description: 'Browse popular, top-rated, and upcoming movies with infinite scroll and filters.' },
  '/tv-series':   { title: 'TV Series – MovieVerse',   description: 'Explore top-rated and trending TV series on MovieVerse.' },
  '/anime':       { title: 'Anime – MovieVerse',       description: 'Explore top anime series and movies on MovieVerse.' },
  '/watchlist':   { title: 'My Watchlist – MovieVerse', description: 'Manage your saved movies and shows to watch next.' },
  '/watched':     { title: 'Watched – MovieVerse',     description: 'View your watched movies and TV history on MovieVerse.' },
  '/favourites':  { title: 'Favourites – MovieVerse',  description: 'Your liked and favourite movies on MovieVerse.' },
  '/profile':     { title: 'Profile – MovieVerse',     description: 'View your MovieVerse profile, reviews, favourites, and stats.' },
  '/ai-features': { title: 'AI Features – MovieVerse', description: 'Search by mood and compare films using MovieVerse Gemini AI.' },
  '/login':       { title: 'Sign In – MovieVerse',     description: 'Sign in or create a MovieVerse account.' },
}

function RouteMetaUpdater() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = ROUTE_META[pathname]
    document.title = meta?.title || 'MovieVerse – Discover, Watch & Track Movies, TV Series & Anime'
    const descEl = document.querySelector('meta[name="description"]')
    if (descEl && meta?.description) {
      descEl.setAttribute('content', meta.description)
    }
  }, [pathname])

  return null
}

// Load page components only when their routes are visited (code splitting)
const LoginPage = React.lazy(() => import('./pages/Login/LoginPage.jsx'))
const WatchlistPage2 = React.lazy(() => import('./pages/Watchlist/WatchlistPage2.jsx'))
const WatchedPage2 = React.lazy(() => import('./pages/Watched/WatchedPage2.jsx'))
const FavouritesPage = React.lazy(() => import('./pages/Favourites/FavouritesPage.jsx'))
const ProfilePage = React.lazy(() => import('./pages/Profile/ProfilePage.jsx'))
const AnimePage = React.lazy(() => import('./pages/Anime/AnimePage.jsx'))
const AnimeDetailsPage = React.lazy(() => import('./pages/AnimeDetails/AnimeDetailsPage.jsx'))
const HomePage = React.lazy(() => import('./pages/Home/HomePage.jsx'))
const MoviesPage = React.lazy(() => import('./pages/Movies/MoviesPage.jsx'))
const TvSeriesPage = React.lazy(() => import('./pages/TvSeries/TvSeriesPage.jsx'))
const MovieDetailsPage = React.lazy(() => import('./pages/MovieDetails/MovieDetailsPage.jsx'))
const AiFeaturesPage = React.lazy(() => import('./pages/AiFeatures/AiFeaturesPage.jsx'))

function App() {
  return (
    // Suspense displays a fallback message while a lazy-loaded page is loading
    <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center' }}>Loading page...</div>}>
      <RouteMetaUpdater />
      <Routes>
      {/* Default → Home (ProtectedRoute guards and redirects to /login if needed) */}
      <Route path="/" element={<Navigate to="/home" replace />} />

      {/* Authentication */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/auth/callback" element={<Navigate to="/home" replace />} />

      {/* ── Protected: Movie Discovery ── */}
      <Route path="/home" element={
        <ProtectedRoute><HomePage /></ProtectedRoute>
      } />
      <Route path="/movies" element={
        <ProtectedRoute><MoviesPage /></ProtectedRoute>
      } />
      <Route path="/tv-series" element={
        <ProtectedRoute><TvSeriesPage /></ProtectedRoute>
      } />
      <Route path="/movie/:id" element={
        <MovieDetailsPage />
      } />
      <Route path="/ai-features" element={
        <ProtectedRoute><AiFeaturesPage /></ProtectedRoute>
      } />

      {/* ── Protected: Member 2 – Watchlist, Watched & Anime ── */}
      <Route path="/watchlist" element={
        <ProtectedRoute><WatchlistPage2 /></ProtectedRoute>
      } />
      <Route path="/watched" element={
        <ProtectedRoute><WatchedPage2 /></ProtectedRoute>
      } />
      <Route path="/favourites" element={
        <ProtectedRoute><FavouritesPage /></ProtectedRoute>
      } />
      <Route path="/profile" element={
        <ProtectedRoute><ProfilePage /></ProtectedRoute>
      } />
      <Route path="/anime" element={
        <ProtectedRoute><AnimePage /></ProtectedRoute>
      } />
      <Route path="/anime/:id" element={
        <ProtectedRoute><AnimeDetailsPage /></ProtectedRoute>
      } />

      {/* ── Protected: Placeholder routes ── */}
      <Route path="/search" element={
        <ProtectedRoute><HomePage /></ProtectedRoute>
      } />
      <Route path="/explore" element={
        <ProtectedRoute><HomePage /></ProtectedRoute>
      } />
      <Route path="/ratings" element={
        <ProtectedRoute><HomePage /></ProtectedRoute>
      } />
      <Route path="/ai-recommender" element={
        <ProtectedRoute><HomePage /></ProtectedRoute>
      } />
      <Route path="/actors" element={
        <ProtectedRoute><HomePage /></ProtectedRoute>
      } />
      <Route path="/genres" element={
        <ProtectedRoute><HomePage /></ProtectedRoute>
      } />
      <Route path="/directors" element={
        <ProtectedRoute><HomePage /></ProtectedRoute>
      } />
      <Route path="/settings" element={
        <ProtectedRoute><HomePage /></ProtectedRoute>
      } />
      </Routes>
    </Suspense>
  )
}

export default App