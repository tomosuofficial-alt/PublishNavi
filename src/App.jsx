import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BookProvider } from './contexts/BookContext';
import Layout from './components/Layout/Layout';
import BookList from './pages/BookList/BookList';
import Dashboard from './pages/Dashboard/Dashboard';
import Planning from './pages/Planning/Planning';
import Writing from './pages/Writing/Writing';
import Editing from './pages/Editing/Editing';
import Design from './pages/Design/Design';
import Publishing from './pages/Publishing/Publishing';
import Marketing from './pages/Marketing/Marketing';

export default function App() {
  return (
    <BookProvider>
      <BrowserRouter>
        <Routes>
          {/* Book List - no sidebar layout */}
          <Route path="/" element={<Layout variant="bookList"><BookList /></Layout>} />

          {/* Book-specific pages - full layout with sidebar */}
          <Route path="/book/:bookId" element={<Layout><Dashboard /></Layout>} />
          <Route path="/book/:bookId/planning" element={<Layout><Planning /></Layout>} />
          <Route path="/book/:bookId/writing" element={<Layout><Writing /></Layout>} />
          <Route path="/book/:bookId/editing" element={<Layout><Editing /></Layout>} />
          <Route path="/book/:bookId/design" element={<Layout><Design /></Layout>} />
          <Route path="/book/:bookId/publishing" element={<Layout><Publishing /></Layout>} />
          <Route path="/book/:bookId/marketing" element={<Layout><Marketing /></Layout>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </BookProvider>
  );
}
