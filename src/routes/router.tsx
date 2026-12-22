import { createHashRouter, Navigate } from 'react-router-dom'
import { SessionTimeoutGuard } from '@/components/SessionTimeoutGuard'

export const router = createHashRouter([
  {
    element: <SessionTimeoutGuard />,
    children: [
      {
        path: '/',
        lazy: async () => {
          const { default: Login } = await import('../pages/Login')
          return { Component: Login }
        },
      },
      {
        path: '/users/register',
        lazy: async () => {
          const { default: Dashboard } = await import('../pages/Home')
          return { Component: Dashboard }
        },
      },
      {
        path: '/librarians/register',
        lazy: async () => {
          const { default: Dashboard } = await import('../pages/Home')
          return { Component: Dashboard }
        },
      },
      {
        path: '/users/search',
        lazy: async () => {
          const { default: SearchUsers } = await import('../pages/SearchUsers')
          return { Component: SearchUsers }
        },
      },
      {
        path: '/users/search/:readerType/:readerId',
        lazy: async () => {
          const { default: UserDetails } = await import('../pages/UserDetails')
          return { Component: UserDetails }
        },
      },
      {
        path: '/users/unlock',
        lazy: async () => {
          const { default: UnlockUsers } = await import('../pages/UnlockUsers')
          return { Component: UnlockUsers }
        },
      },
      {
        path: '/authors/register',
        lazy: async () => {
          const { default: Authors } = await import('../pages/Authors')
          return { Component: Authors }
        },
      },
      {
        path: '/genres/register',
        lazy: async () => {
          const { default: Genres } = await import('../pages/Genres')
          return { Component: Genres }
        },
      },
      {
        path: '/books/search',
        lazy: async () => {
          const { default: BookSearch } = await import('../pages/BookSearch')
          return { Component: BookSearch }
        },
      },
      {
        path: '/books/search/:bookId/waitlist',
        lazy: async () => {
          const { default: Waitlist } = await import('../pages/Waitlist')
          return { Component: Waitlist }
        },
      },
      {
        path: '/books/search/:bookId/waitlist/history',
        lazy: async () => {
          const { WaitlistHistory } = await import('../pages/Waitlist')
          return { Component: WaitlistHistory }
        },
      },
      {
        path: '/books/search/:bookId',
        lazy: async () => {
          const { default: BookSearch } = await import('../pages/BookSearch')
          return { Component: BookSearch }
        },
      },
      {
        path: '/books/register',
        lazy: async () => {
          const { default: Books } = await import('../pages/Books')
          return { Component: Books }
        },
      },
      {
        path: '/copies/register',
        lazy: async () => {
          const { default: Copies } = await import('../pages/Copies')
          return { Component: Copies }
        },
      },
      {
        path: '/copies/search',
        lazy: async () => {
          const { default: CopySearch } = await import('../pages/CopySearch')
          return { Component: CopySearch }
        },
      },
      {
        path: '/copies/search/:copyId',
        lazy: async () => {
          const { default: CopySearch } = await import('../pages/CopySearch')
          return { Component: CopySearch }
        },
      },
      {
        path: '/loan-rules',
        lazy: async () => {
          const { default: LoanRules } = await import('../pages/LoanRules')
          return { Component: LoanRules }
        },
      },
      {
        path: '/loans/borrow',
        lazy: async () => {
          const { default: BorrowCopy } = await import('../pages/BorrowCopy')
          return { Component: BorrowCopy }
        },
      },
      {
        path: '/loans/edit-due-date',
        lazy: async () => {
          const { default: EditLoanDueDate } = await import('../pages/EditLoanDueDate')
          return { Component: EditLoanDueDate }
        },
      },
      {
        path: '/loans/receive-copy',
        lazy: async () => {
          const { default: ReceiveCopy } = await import('../pages/ReceiveCopy')
          return { Component: ReceiveCopy }
        },
      },
      {
        path: '/loans/renew-copy',
        lazy: async () => {
          const { default: RenewCopy } = await import('../pages/RenewCopy')
          return { Component: RenewCopy }
        },
      },
      {
        path: '/books/high-demand',
        lazy: async () => {
          const { default: HighDemandBooks } = await import('../pages/HighDemandBooks')
          return { Component: HighDemandBooks }
        },
      },
      {
        path: '/loans/overdue-copies',
        lazy: async () => {
          const { default: OverdueCopies } = await import('../pages/OverdueCopies')
          return { Component: OverdueCopies }
        },
      },
      { path: '/home', element: <Navigate replace to="/users/register" /> },
      { path: '/authors', element: <Navigate replace to="/authors/register" /> },
      { path: '/genres', element: <Navigate replace to="/genres/register" /> },
      { path: '/books', element: <Navigate replace to="/books/register" /> },
      { path: '/copies', element: <Navigate replace to="/copies/register" /> },
    ],
  },
])
