import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { STORAGE_KEYS, DEFAULT_BOOK_DATA } from '../utils/constants';

const BookContext = createContext(null);

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

function loadFromStorage(key, fallback) {
    try {
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : fallback;
    } catch {
        return fallback;
    }
}

function saveToStorage(key, value) {
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.warn('Failed to save to localStorage:', e);
    }
}

export function BookProvider({ children }) {
    const [books, setBooks] = useState(() => {
        const stored = loadFromStorage(STORAGE_KEYS.BOOKS, null);
        if (stored) return stored;

        // Migrate legacy single-book data
        const legacyBook = loadFromStorage(STORAGE_KEYS.BOOK_DATA, null);
        const legacyProgress = loadFromStorage(STORAGE_KEYS.PHASE_PROGRESS, {});
        const legacyActivities = loadFromStorage(STORAGE_KEYS.ACTIVITIES, []);

        if (legacyBook && (legacyBook.title || legacyBook.chapters?.length > 0)) {
            const id = generateId();
            const migrated = {
                ...DEFAULT_BOOK_DATA,
                ...legacyBook,
                id,
                phaseProgress: legacyProgress,
                activities: legacyActivities,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };
            return { [id]: migrated };
        }

        return {};
    });

    const [activeBookId, setActiveBookId] = useState(() => {
        const storedId = loadFromStorage(STORAGE_KEYS.ACTIVE_BOOK_ID, null);
        if (storedId) return storedId;

        // Auto-select first book if migrated
        const stored = loadFromStorage(STORAGE_KEYS.BOOKS, null);
        if (stored) {
            const keys = Object.keys(stored);
            return keys.length > 0 ? keys[0] : null;
        }

        // Check migrated legacy data
        const legacyBook = loadFromStorage(STORAGE_KEYS.BOOK_DATA, null);
        if (legacyBook && (legacyBook.title || legacyBook.chapters?.length > 0)) {
            // ID would have been generated in the books state init
        }

        return null;
    });

    // Sync active book ID if books changed and current active is invalid
    useEffect(() => {
        const keys = Object.keys(books);
        if (activeBookId && !books[activeBookId]) {
            setActiveBookId(keys.length > 0 ? keys[0] : null);
        }
        if (!activeBookId && keys.length > 0) {
            setActiveBookId(keys[0]);
        }
    }, [books, activeBookId]);

    // Persist to localStorage
    useEffect(() => {
        saveToStorage(STORAGE_KEYS.BOOKS, books);
    }, [books]);

    useEffect(() => {
        saveToStorage(STORAGE_KEYS.ACTIVE_BOOK_ID, activeBookId);
    }, [activeBookId]);

    const createBook = useCallback((title = '') => {
        const id = generateId();
        const now = new Date().toISOString();
        const newBook = {
            ...DEFAULT_BOOK_DATA,
            id,
            title,
            createdAt: now,
            updatedAt: now,
        };
        setBooks(prev => ({ ...prev, [id]: newBook }));
        setActiveBookId(id);
        return id;
    }, []);

    const deleteBook = useCallback((bookId) => {
        setBooks(prev => {
            const next = { ...prev };
            delete next[bookId];
            return next;
        });
    }, []);

    const updateBook = useCallback((bookId, updates) => {
        setBooks(prev => {
            if (!prev[bookId]) return prev;
            return {
                ...prev,
                [bookId]: {
                    ...prev[bookId],
                    ...updates,
                    updatedAt: new Date().toISOString(),
                },
            };
        });
    }, []);

    const switchBook = useCallback((bookId) => {
        if (books[bookId]) {
            setActiveBookId(bookId);
        }
    }, [books]);

    const activeBook = activeBookId ? books[activeBookId] || null : null;

    const bookList = Object.values(books).sort(
        (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
    );

    return (
        <BookContext.Provider value={{
            books,
            bookList,
            activeBook,
            activeBookId,
            createBook,
            deleteBook,
            updateBook,
            switchBook,
        }}>
            {children}
        </BookContext.Provider>
    );
}

export function useBooks() {
    const ctx = useContext(BookContext);
    if (!ctx) throw new Error('useBooks must be used within BookProvider');
    return ctx;
}

export function useActiveBook() {
    const { activeBook, activeBookId, updateBook } = useBooks();

    const update = useCallback((updates) => {
        if (activeBookId) {
            updateBook(activeBookId, updates);
        }
    }, [activeBookId, updateBook]);

    return [activeBook, update];
}
