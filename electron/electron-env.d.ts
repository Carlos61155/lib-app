/// <reference types="vite-plugin-electron/electron-env" />

declare namespace NodeJS {
  interface ProcessEnv {
    /**
     * The built directory structure
     *
     * ```tree
     * ├─┬─┬ dist
     * │ │ └── index.html
     * │ │
     * │ ├─┬ dist-electron
     * │ │ ├── main.js
     * │ │ └── preload.js
     * │
     * ```
     */
    APP_ROOT: string;
    /** /dist/ or /public/ */
    VITE_PUBLIC: string;
  }
}

// Used in Renderer process, expose in `preload.ts`
interface Window {
  ipcRenderer: import("electron").IpcRenderer;

  authAPI: {
    login: (
      accessCode: string,
      password: string,
    ) => Promise<{
      user: {
        id: string;
        name: string;
        accessCode: string;
        role: "BIBLIOTECARIO";
        mustChangePassword: boolean;
      };
    }>;

    changePassword: (
      currentPassword: string,
      newPassword: string,
    ) => Promise<{ success: true }>;

    getSession: () => Promise<{
      user: {
        id: string;
        name: string;
        role: "BIBLIOTECARIO";
        mustChangePassword: boolean;
      };
      idleTimeoutMs: number;
    } | null>;

    logout: () => Promise<{ success: true }>;
    activity: () => Promise<boolean>;

    createStudent: (input: {
      name: string;
      email: string;
      cpf: string;
      registrationNumber: string;
      course: string;
    }) => Promise<{
      id: string;
      name: string;
      email: string;
      registrationNumber: string;
      course: string;
    }>;

    createProfessor: (input: {
      name: string;
      email: string;
      cpf: string;
      department: string;
      registrationNumber: string;
    }) => Promise<{
      id: string;
      name: string;
      email: string;
      registrationNumber: string;
    }>;

    createLibrarian: (input: {
      name: string;
      email: string;
      cpf: string;
    }) => Promise<{
      id: string;
      name: string;
      email: string;
      accessCode: string;
      temporaryPassword: string;
    }>;

    createAuthor: (input: {
      name: string;
      nationality: string;
      pseudonym?: string;
      dateOfBirth?: string;
      dateOfDeath?: string;
      biography?: string;
    }) => Promise<{
      id: string;
      name: string;
      nationality: string;
      pseudonym: string | null;
      dateOfBirth: Date | null;
      dateOfDeath: Date | null;
      biography: string | null;
      isActive: boolean;
      createdAt: Date;
      updatedAt: Date;
    }>;

    listActiveAuthors: () => Promise<{ id: string; name: string }[]>;

    createGenre: (input: { name: string; description?: string }) => Promise<{
      id: string;
      name: string;
      description: string | null;
      isActive: boolean;
      createdAt: Date;
      updatedAt: Date;
    }>;

    listActiveGenres: () => Promise<{ id: string; name: string }[]>;

    selectBookCover: () => Promise<{
      token: string;
      fileName: string;
      previewDataUrl: string;
    } | null>;

    discardBookCover: (token: string) => Promise<{
      success: true;
    }>;

    searchActiveBooks: (query: string) => Promise<
      {
        id: string;
        title: string;
        isbn: string;
        authors: {
          author: {
            name: string;
          };
        }[];
      }[]
    >;

    createCopies: (input: {
      bookId: string;
      copies: {
        shelfLocation: string;
        conservationCondition: "NEW" | "GOOD" | "FAIR" | "POOR";
        observation?: string;
      }[];
      acquisitionDate?: string;
      acquisitionMethod?: string;
    }) => Promise<{
      book: {
        id: string;
        title: string;
        isActive: boolean;
      };
      quantity: number;
      copies: {
        id: string;
        inventoryCode: string;
        status: string;
        shelfLocation: string | null;
        conservationCondition: string | null;
        observation: string | null;
      }[];
      createdAt: Date;
    }>;

    createBook: (input: {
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
    }) => Promise<{
      id: string;
      title: string;
      isbn: string;
      publisher: string;
      yearOfPublication: number;
      subTitle: string | null;
      edition: string | null;
      numberOfPages: number | null;
      language: string | null;
      synopsis: string | null;
      coverPath: string | null;
      isActive: boolean;
      createdAt: Date;
      updatedAt: Date;
      authors: {
        bookId: string;
        authorId: string;
        author: {
          id: string;
          name: string;
          nationality: string;
          pseudonym: string | null;
          dateOfBirth: Date | null;
          dateOfDeath: Date | null;
          biography: string | null;
          isActive: boolean;
          createdAt: Date;
          updatedAt: Date;
        };
      }[];
      genres: {
        bookId: string;
        genreId: string;
        genre: {
          id: string;
          name: string;
          description: string | null;
          isActive: boolean;
          createdAt: Date;
          updatedAt: Date;
        };
      }[];
    }>;
    listLoanRules: () => Promise<
      {
        id: string;
        profile: "STUDENT" | "PROFESSOR";
        loanPeriodDays: number;
        maxSimultaneousLoans: number;
        maxRenewals: number;
        renewalPeriodDays: number;
        blockingDaysPerOverdueDay: number;
        createdAt: Date;
        updatedAt: Date;
      }[]
    >;

    updateLoanRule: (input: {
      profile: "STUDENT" | "PROFESSOR";
      loanPeriodDays: number;
      maxSimultaneousLoans: number;
      maxRenewals: number;
      renewalPeriodDays: number;
      blockingDaysPerOverdueDay: number;
    }) => Promise<{
      id: string;
      profile: "STUDENT" | "PROFESSOR";
      loanPeriodDays: number;
      maxSimultaneousLoans: number;
      maxRenewals: number;
      renewalPeriodDays: number;
      blockingDaysPerOverdueDay: number;
      createdAt: Date;
      updatedAt: Date;
    }>;

    createLoan: (input: {
      readerId: string;
      readerType: "STUDENT" | "PROFESSOR";
      inventoryCode: string;
    }) => Promise<
      Awaited<
        ReturnType<import("./loan/loan.service").LoanService["createLoan"]>
      >
    >;
    renewLoan: (input: {
      inventoryCode: string;
    }) => Promise<
      Awaited<
        ReturnType<import("./loan/loan.service").LoanService["renewCopy"]>
      >
    >;
    searchWaitlistBooks: (
      query: string,
    ) => Promise<
      Awaited<
        ReturnType<
          import("./waitlist/waitlist.service").WaitlistService["searchBooks"]
        >
      >
    >;
    listBookWaitlist: (
      bookId: string,
    ) => Promise<
      Awaited<
        ReturnType<
          import("./waitlist/waitlist.service").WaitlistService["list"]
        >
      >
    >;
    previewWaitlistEntry: (input: {
      bookId: string;
      registrationNumber: string;
    }) => Promise<
      Awaited<
        ReturnType<
          import("./waitlist/waitlist.service").WaitlistService["preview"]
        >
      >
    >;
    addWaitlistEntry: (input: {
      bookId: string;
      registrationNumber: string;
    }) => Promise<
      Awaited<
        ReturnType<import("./waitlist/waitlist.service").WaitlistService["add"]>
      >
    >;
    removeWaitlistEntry: (input: {
      entryId: string;
      confirmed: true;
    }) => Promise<{ success: true }>;
    listUndeliveredWaitlistNotifications: () => Promise<
      Awaited<
        ReturnType<
          import("./waitlist/waitlist.service").WaitlistService["listUndelivered"]
        >
      >
    >;

    searchCopies: (filters: {
      inventoryCode?: string;
      status?: string;
      shelfLocation?: string;
      conservationCondition?: string;
      bookId?: string;
    }) => Promise<
      {
        id: string;
        inventoryCode: string;
        status: string;
        shelfLocation: string | null;
        book: {
          title: string;
          isActive: boolean;
        };
      }[]
    >;

    getCopyDetails: (copyId: string) => Promise<{
      id: string;
      inventoryCode: string;
      status: string;
      shelfLocation: string | null;
      conservationCondition: string | null;
      acquisitionDate: Date | null;
      book: {
        title: string;
        isbn: string;
        publisher: string;
        yearOfPublication: number;
        isActive: boolean;
        authors: {
          author: {
            name: string;
          };
        }[];
      };
    }>;

    searchBooksForCopyFilter: (query: string) => Promise<
      {
        id: string;
        title: string;
        isbn: string;
        isActive: boolean;
        authors: {
          author: {
            name: string;
          };
        }[];
      }[]
    >;

    searchBooks: (filters: {
      title?: string;
      author?: string;
      genre?: string;
      publisher?: string;
      isbn?: string;
      yearOfPublication?: string;
      availableOnly?: boolean;
    }) => Promise<
      Awaited<
        ReturnType<import("./book/book.service").BookService["searchBooks"]>
      >
    >;

    getBookSearchDetails: (
      bookId: string,
    ) => Promise<
      Awaited<
        ReturnType<import("./book/book.service").BookService["getBookDetails"]>
      >
    >;

    getBookCoverData: (coverPath: string) => Promise<string | null>;

    searchUsers: (filters: {
      name?: string;
      registrationNumber?: string;
      cpf?: string;
      type?: "STUDENT" | "PROFESSOR";
      status?: "ACTIVE" | "BLOCKED";
    }) => Promise<
      {
        id: string;
        name: string;
        type: "STUDENT" | "PROFESSOR";
        registrationNumber: string;
        status: "ACTIVE" | "BLOCKED";
        blockedAt: Date | null;
        blockReason: string | null;
      }[]
    >;

    searchReadersForBlocking: (filters: {
      name?: string;
      registrationNumber?: string;
      cpf?: string;
      type?: "STUDENT" | "PROFESSOR";
      status?: "ACTIVE" | "BLOCKED";
    }) => Promise<
      Awaited<
        ReturnType<
          import("./user/reader-block.service").ReaderBlockService["searchReaders"]
        >
      >
    >;

    blockReader: (input: {
      readerId: string;
      readerType: "STUDENT" | "PROFESSOR";
      reason: string;
    }) => Promise<
      Awaited<
        ReturnType<
          import("./user/reader-block.service").ReaderBlockService["blockReader"]
        >
      >
    >;

    searchBlockedReaders: (filters: {
      name?: string;
      registrationNumber?: string;
      cpf?: string;
      type?: "STUDENT" | "PROFESSOR";
    }) => Promise<
      Awaited<
        ReturnType<
          import("./user/unlock.service").ReaderUnlockService["searchBlockedReaders"]
        >
      >
    >;

    unlockReader: (input: {
      readerId: string;
      readerType: "STUDENT" | "PROFESSOR";
    }) => Promise<
      Awaited<
        ReturnType<
          import("./user/unlock.service").ReaderUnlockService["unlockReader"]
        >
      >
    >;

    getUserDetails: (input: {
      readerId: string;
      readerType: "STUDENT" | "PROFESSOR";
    }) => Promise<
      Awaited<
        ReturnType<import("./user/user.service").UserService["getUserDetails"]>
      >
    >;

    searchOngoingLoans: (filters: {
      name?: string;
      registrationNumber?: string;
      inventoryCode?: string;
      title?: string;
    }) => Promise<
      Awaited<
        ReturnType<
          import("./loan/loan.service").LoanService["searchOngoingLoans"]
        >
      >
    >;

    searchOverdueLoans: (filters?: {
      readerType?: "STUDENT" | "PROFESSOR";
      minOverdueDays?: number;
      readerStatus?: "ACTIVE" | "BLOCKED";
      text?: string;
      sortBy?: "OVERDUE_DAYS" | "TITLE" | "READER" | "PENALTY_DAYS";
      sortDirection?: "asc" | "desc";
    }) => Promise<
      Awaited<
        ReturnType<
          import("./loan/loan.service").LoanService["searchOverdueLoans"]
        >
      >
    >;

    updateLoanDueDate: (input: {
      loanId: string;
      newDueDate: string;
      reason: string;
    }) => Promise<
      Awaited<
        ReturnType<import("./loan/loan.service").LoanService["updateDueDate"]>
      >
    >;
  };
}
