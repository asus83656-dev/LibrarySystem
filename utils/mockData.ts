import { Book } from '../types';

export const MOCK_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The C Programming Language',
    author: 'Brian Kernighan & Dennis Ritchie',
    isbn: '978-0131103627',
    category: 'Computer Science',
    status: 'Available',
    addedDate: '2023-01-15'
  },
  {
    id: '2',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isbn: '978-0132350884',
    category: 'Software Engineering',
    status: 'Issued',
    addedDate: '2023-02-20'
  },
  {
    id: '3',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    isbn: '978-0262033848',
    category: 'Computer Science',
    status: 'Available',
    addedDate: '2023-03-10'
  },
  {
    id: '4',
    title: 'Design Patterns',
    author: 'Erich Gamma',
    isbn: '978-0201633610',
    category: 'Software Engineering',
    status: 'Available',
    addedDate: '2023-04-05'
  },
  {
    id: '5',
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt',
    isbn: '978-0201616224',
    category: 'Software Engineering',
    status: 'Lost',
    addedDate: '2023-05-12'
  }
];