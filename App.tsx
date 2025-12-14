import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { BookInventory } from './components/BookInventory';
import { DeveloperTools } from './components/DeveloperTools';
import { Book, ViewState } from './types';
import { MOCK_BOOKS } from './utils/mockData';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [books, setBooks] = useState<Book[]>(MOCK_BOOKS);

  const handleAddBook = (newBook: Book) => {
    setBooks(prev => [newBook, ...prev]);
  };

  const handleDeleteBook = (id: string) => {
    setBooks(prev => prev.filter(b => b.id !== id));
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard books={books} />;
      case 'inventory':
        return <BookInventory books={books} onAdd={handleAddBook} onDelete={handleDeleteBook} />;
      case 'developer':
        return <DeveloperTools />;
      default:
        return <Dashboard books={books} />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      <main className="flex-1 overflow-y-auto h-full p-6 lg:p-10">
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;