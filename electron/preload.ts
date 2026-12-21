import { contextBridge, ipcRenderer } from "electron";

type CreateStudentInput = {
  name: string;
  email: string;
  cpf: string;
  registrationNumber: string;
  course: string;
};

type CreateProfessorInput = {
  name: string;
  email: string;
  cpf: string;
  department: string;
  registrationNumber: string;
};

type CreateLibrarianInput = {
  name: string;
  email: string;
  cpf: string;
};

type CreateAuthorInput = {
  name: string;
  nationality: string;
  pseudonym?: string;
  dateOfBirth?: string;
  dateOfDeath?: string;
  biography?: string;
};

type CreateGenreInput = {
  name: string;
  description?: string;
};

type CreateBookInput = {
  title: string;
  isbn: string;
  publisher: string;
  yearOfPublication: number | string;
  authorIds: string[];
  genreIds: string[];
  subTitle?: string;
  edition?: string;
  numberOfPages?: number | string;
  language?: string;
  synopsis?: string;
  coverToken?: string;
};

type CreateCopiesInput = {
  bookId: string;
  copies: {
    shelfLocation: string;
    conservationCondition: "NEW" | "GOOD" | "FAIR" | "POOR";
    observation?: string;
  }[];
  acquisitionDate?: string;
  acquisitionMethod?: string;
};

type LoanProfile = "STUDENT" | "PROFESSOR";

type CreateLoanInput = {
  readerId: string;
  readerType: LoanProfile;
  inventoryCode: string;
};

type UpdateLoanRuleInput = {
  profile: LoanProfile;
  loanPeriodDays: number;
  maxSimultaneousLoans: number;
  maxRenewals: number;
  renewalPeriodDays: number;
  blockingDaysPerOverdueDay: number;
};

type SearchBooksFilters = {
  title?: string;
  author?: string;
  genre?: string;
  publisher?: string;
  isbn?: string;
  yearOfPublication?: string;
  availableOnly?: boolean;
};

type SearchUsersFilters = {
  name?: string;
  registrationNumber?: string;
  cpf?: string;
  type?: "STUDENT" | "PROFESSOR";
  status?: "ACTIVE" | "BLOCKED";
};

type SearchBlockedReadersFilters = {
  name?: string;
  registrationNumber?: string;
  cpf?: string;
  type?: "STUDENT" | "PROFESSOR";
};

type UnlockReaderInput = {
  readerId: string;
  readerType: "STUDENT" | "PROFESSOR";
};

type BlockReaderInput = UnlockReaderInput & { reason: string };

type SearchOngoingLoansFilters = {
  name?: string;
  registrationNumber?: string;
  inventoryCode?: string;
  title?: string;
};

type UpdateLoanDueDateInput = {
  loanId: string;
  newDueDate: string;
  reason: string;
};

type ReturnLoanInput = {
  inventoryCode: string;
  conservationCondition?: "NEW" | "GOOD" | "FAIR" | "POOR";
};

contextBridge.exposeInMainWorld("authAPI", {
  login: (accessCode: string, password: string) =>
    ipcRenderer.invoke("auth:login", { accessCode, password }),

  changePassword: (currentPassword: string, newPassword: string) =>
    ipcRenderer.invoke("auth:change-password", {
      currentPassword,
      newPassword,
    }),

  getSession: () => ipcRenderer.invoke("auth:get-session"),
  logout: () => ipcRenderer.invoke("auth:logout"),
  activity: () => ipcRenderer.invoke("auth:activity"),

  createStudent: (input: CreateStudentInput) =>
    ipcRenderer.invoke("registration:create-student", input),

  createProfessor: (input: CreateProfessorInput) =>
    ipcRenderer.invoke("registration:create-professor", input),

  createLibrarian: (input: CreateLibrarianInput) =>
    ipcRenderer.invoke("registration:create-librarian", input),

  createAuthor: (input: CreateAuthorInput) =>
    ipcRenderer.invoke("author:create", input),

  listActiveAuthors: () => ipcRenderer.invoke("author:list-active"),

  createGenre: (input: CreateGenreInput) =>
    ipcRenderer.invoke("genre:create", input),

  listActiveGenres: () => ipcRenderer.invoke("genre:list-active"),

  createBook: (input: CreateBookInput) =>
    ipcRenderer.invoke("book:create", input),

  selectBookCover: () => ipcRenderer.invoke("book:select-cover"),

  discardBookCover: (token: string) =>
    ipcRenderer.invoke("book:discard-cover", token),

  searchActiveBooks: (query: string) =>
    ipcRenderer.invoke("copy:search-active-books", query),

  createCopies: (input: CreateCopiesInput) =>
    ipcRenderer.invoke("copy:create", input),

  listLoanRules: () => ipcRenderer.invoke("loan-rules:list"),

  updateLoanRule: (input: UpdateLoanRuleInput) =>
    ipcRenderer.invoke("loan-rules:update", input),

  createLoan: (input: CreateLoanInput) =>
    ipcRenderer.invoke("loan:create", input),
  returnLoan: (input: ReturnLoanInput) =>
    ipcRenderer.invoke("loan:return-copy", input),
  renewLoan: (input: { inventoryCode: string }) =>
    ipcRenderer.invoke("loan:renew-copy", input),
  searchWaitlistBooks: (query: string) =>
    ipcRenderer.invoke("waitlist:search-books", { query }),
  listBookWaitlist: (bookId: string) =>
    ipcRenderer.invoke("waitlist:list", bookId),
  previewWaitlistEntry: (input: {
    bookId: string;
    registrationNumber: string;
  }) => ipcRenderer.invoke("waitlist:preview", input),
  addWaitlistEntry: (input: { bookId: string; registrationNumber: string }) =>
    ipcRenderer.invoke("waitlist:add", input),
  removeWaitlistEntry: (input: { entryId: string; confirmed: true }) =>
    ipcRenderer.invoke("waitlist:remove", input),
  listUndeliveredWaitlistNotifications: () =>
    ipcRenderer.invoke("waitlist:list-undelivered"),

  searchCopies: (filters: {
    inventoryCode?: string;
    status?: string;
    shelfLocation?: string;
    conservationCondition?: string;
    bookId?: string;
  }) => ipcRenderer.invoke("copy:search", filters),

  getCopyDetails: (copyId: string) =>
    ipcRenderer.invoke("copy:details", copyId),

  searchBooksForCopyFilter: (query: string) =>
    ipcRenderer.invoke("copy:search-books-for-filter", query),

  searchBooks: (filters: SearchBooksFilters) =>
    ipcRenderer.invoke("book:search", filters),

  getBookSearchDetails: (bookId: string) =>
    ipcRenderer.invoke("book:search-details", bookId),

  getBookCoverData: (coverPath: string) =>
    ipcRenderer.invoke("book:cover-data", coverPath),

  searchUsers: (filters: SearchUsersFilters) =>
    ipcRenderer.invoke("user:search", filters),

  getUserDetails: (input: {
    readerId: string;
    readerType: "STUDENT" | "PROFESSOR";
  }) => ipcRenderer.invoke("user:details", input),

  searchBlockedReaders: (filters: SearchBlockedReadersFilters) =>
    ipcRenderer.invoke("user:search-blocked", filters),

  searchReadersForBlocking: (filters: SearchUsersFilters) =>
    ipcRenderer.invoke("user:search-for-block", filters),

  blockReader: (input: BlockReaderInput) =>
    ipcRenderer.invoke("user:block-reader", input),

  unlockReader: (input: UnlockReaderInput) =>
    ipcRenderer.invoke("user:unlock", input),

  searchOngoingLoans: (filters: SearchOngoingLoansFilters) =>
    ipcRenderer.invoke("loan:search-ongoing", filters),
  searchOverdueLoans: (filters?: {
    readerType?: "STUDENT" | "PROFESSOR";
    minOverdueDays?: number;
    readerStatus?: "ACTIVE" | "BLOCKED";
    text?: string;
    sortBy?: "OVERDUE_DAYS" | "TITLE" | "READER" | "PENALTY_DAYS";
    sortDirection?: "asc" | "desc";
  }) => ipcRenderer.invoke("loan:search-overdue", filters ?? {}),

  updateLoanDueDate: (input: UpdateLoanDueDateInput) =>
    ipcRenderer.invoke("loan:update-due-date", input),

  listUndeliveredLoanNotifications: () =>
    ipcRenderer.invoke("loan-notifications:list-undelivered"),

  searchHighDemandBooks: (filters?: { startDate: string; endDate: string }) =>
    ipcRenderer.invoke("book-demand:search", filters),
  getBookDemandRule: () => ipcRenderer.invoke("book-demand:get-rule"),
  updateBookDemandRule: (input: { maxCopies: number; minPressure: number }) =>
    ipcRenderer.invoke("book-demand:update-rule", input),
});
