"use strict";
const electron = require("electron");
electron.contextBridge.exposeInMainWorld("authAPI", {
  login: (accessCode, password) => electron.ipcRenderer.invoke("auth:login", { accessCode, password }),
  changePassword: (currentPassword, newPassword) => electron.ipcRenderer.invoke("auth:change-password", {
    currentPassword,
    newPassword
  }),
  getSession: () => electron.ipcRenderer.invoke("auth:get-session"),
  logout: () => electron.ipcRenderer.invoke("auth:logout"),
  activity: () => electron.ipcRenderer.invoke("auth:activity"),
  createStudent: (input) => electron.ipcRenderer.invoke("registration:create-student", input),
  createProfessor: (input) => electron.ipcRenderer.invoke("registration:create-professor", input),
  createLibrarian: (input) => electron.ipcRenderer.invoke("registration:create-librarian", input),
  createAuthor: (input) => electron.ipcRenderer.invoke("author:create", input),
  listActiveAuthors: () => electron.ipcRenderer.invoke("author:list-active"),
  createGenre: (input) => electron.ipcRenderer.invoke("genre:create", input),
  listActiveGenres: () => electron.ipcRenderer.invoke("genre:list-active"),
  createBook: (input) => electron.ipcRenderer.invoke("book:create", input),
  selectBookCover: () => electron.ipcRenderer.invoke("book:select-cover"),
  discardBookCover: (token) => electron.ipcRenderer.invoke("book:discard-cover", token),
  searchActiveBooks: (query) => electron.ipcRenderer.invoke("copy:search-active-books", query),
  createCopies: (input) => electron.ipcRenderer.invoke("copy:create", input),
  listLoanRules: () => electron.ipcRenderer.invoke("loan-rules:list"),
  updateLoanRule: (input) => electron.ipcRenderer.invoke("loan-rules:update", input),
  createLoan: (input) => electron.ipcRenderer.invoke("loan:create", input),
  searchCopies: (filters) => electron.ipcRenderer.invoke("copy:search", filters),
  getCopyDetails: (copyId) => electron.ipcRenderer.invoke("copy:details", copyId),
  searchBooksForCopyFilter: (query) => electron.ipcRenderer.invoke("copy:search-books-for-filter", query),
  searchBooks: (filters) => electron.ipcRenderer.invoke("book:search", filters),
  getBookSearchDetails: (bookId) => electron.ipcRenderer.invoke("book:search-details", bookId),
  getBookCoverData: (coverPath) => electron.ipcRenderer.invoke("book:cover-data", coverPath),
  searchUsers: (filters) => electron.ipcRenderer.invoke("user:search", filters),
  searchBlockedReaders: (filters) => electron.ipcRenderer.invoke("user:search-blocked", filters),
  unlockReader: (input) => electron.ipcRenderer.invoke("user:unlock", input),
  searchOngoingLoans: (filters) => electron.ipcRenderer.invoke("loan:search-ongoing", filters),
  updateLoanDueDate: (input) => electron.ipcRenderer.invoke("loan:update-due-date", input)
});
