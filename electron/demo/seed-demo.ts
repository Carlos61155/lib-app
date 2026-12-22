import { existsSync, lstatSync, unlinkSync } from "node:fs";
import path from "node:path";
import { initializeDatabase, applySqliteMigrations, prisma } from "../database";
import { AuthService } from "../auth/auth.service";
import { ensureDefaultLoanRules } from "../loan/loan-rules/loan.rules.seed";
import { RegistrationService } from "../registration/registration.service";
import { AuthorService } from "../author/author.service";
import { GenreService } from "../genre/genre.service";
import { BookService } from "../book/book.service";
import { CopyService } from "../copy/copy.service";
import { LoanService } from "../loan/loan.service";
import { WaitlistService } from "../waitlist/waitlist.service";
import { ReaderBlockService } from "../user/reader-block.service";
import { BookDemandService } from "../book-demand/book-demand.service";

const databasePath = path.resolve(process.cwd(), "prisma", "demo.db");
const migrationsPath = path.resolve(process.cwd(), "prisma", "migrations");
const day = 24 * 60 * 60 * 1000;
const relativeDate = (offset: number) => new Date(Date.now() + offset * day);
const dateString = (date: Date) => date.toISOString().slice(0, 10);

function validIsbn(index: number): string {
  const firstTwelve = `9780000000${String(index + 1).padStart(2, "0")}`;
  const sum = [...firstTwelve].reduce(
    (total, digit, position) =>
      total + Number(digit) * (position % 2 === 0 ? 1 : 3),
    0,
  );
  return `${firstTwelve}${(10 - (sum % 10)) % 10}`;
}

async function main() {
  if (databasePath !== path.resolve(process.cwd(), "prisma", "demo.db")) {
    throw new Error("Refusing to prepare a database outside prisma/demo.db");
  }
  if (existsSync(databasePath)) {
    if (lstatSync(databasePath).isSymbolicLink()) {
      throw new Error("Refusing to replace a symlink at prisma/demo.db");
    }
    unlinkSync(databasePath);
  }
  for (const suffix of ["-journal", "-wal", "-shm"]) {
    const sidecarPath = `${databasePath}${suffix}`;
    if (existsSync(sidecarPath)) {
      if (lstatSync(sidecarPath).isSymbolicLink()) {
        throw new Error(`Refusing to replace a symlink at ${sidecarPath}`);
      }
      unlinkSync(sidecarPath);
    }
  }

  await initializeDatabase(`file:${databasePath.replace(/\\/g, "/")}`);
  await applySqliteMigrations(migrationsPath);
  await ensureDefaultLoanRules(prisma);

  const authService = new AuthService();
  await authService.provisionInitialLibrarian({
    name: "Marina Costa",
    email: "marina.costa@biblioteca.local",
    cpf: "32165498791",
    accessCode: "BIBLIOTECA-DEMO",
    password: "senha-local-de-demonstracao",
  });
  const librarian = await prisma.librarian.findUniqueOrThrow({
    where: { accessCode: "BIBLIOTECA-DEMO" },
  });
  // The provisioner requires a first-login password change; the isolated demo
  // session has no login screen, so mark this local account ready for use.
  await prisma.librarian.update({
    where: { id: librarian.id },
    data: { mustChangePassword: false },
  });

  const registrationService = new RegistrationService();
  const authorService = new AuthorService();
  const genreService = new GenreService();
  const bookService = new BookService();
  const copyService = new CopyService();
  const loanService = new LoanService();
  const waitlistService = new WaitlistService();
  const readerBlockService = new ReaderBlockService();
  const bookDemandService = new BookDemandService();

  const readerInputs = [
    { type: "STUDENT", name: "Ana Beatriz Oliveira", email: "ana.oliveira@example.com", cpf: "52998224725", registrationNumber: "20241001", course: "Biblioteconomia" },
    { type: "STUDENT", name: "Rafael Mendes", email: "rafael.mendes@example.com", cpf: "11144477735", registrationNumber: "20241002", course: "Sistemas de Informação" },
    { type: "STUDENT", name: "Camila Rocha", email: "camila.rocha@example.com", cpf: "22233344405", registrationNumber: "20241003", course: "História" },
    { type: "STUDENT", name: "Lucas Ferreira", email: "lucas.ferreira@example.com", cpf: "93541134780", registrationNumber: "20241004", course: "Letras" },
    { type: "PROFESSOR", name: "Prof. Helena Martins", email: "helena.martins@example.com", cpf: "16899535009", registrationNumber: "DOC-018", department: "Linguagens" },
    { type: "PROFESSOR", name: "Prof. Eduardo Nascimento", email: "eduardo.nascimento@example.com", cpf: "39053344705", registrationNumber: "DOC-027", department: "Ciências Humanas" },
    { type: "STUDENT", name: "Sofia Almeida", email: "sofia.almeida@example.com", cpf: "12345678909", registrationNumber: "20241005", course: "Pedagogia" },
  ] as const;
  const students: string[] = [];
  const professors: string[] = [];
  for (const reader of readerInputs) {
    if (reader.type === "STUDENT") {
      const student = await registrationService.createStudent({
        name: reader.name,
        email: reader.email,
        cpf: reader.cpf,
        registrationNumber: reader.registrationNumber,
        course: reader.course,
      }, librarian.id);
      students.push(student.id);
      if (reader.name === "Sofia Almeida") {
        await readerBlockService.blockReader({
          readerId: student.id,
          readerType: "STUDENT",
          reason: "Bloqueio administrativo para demonstração",
        }, librarian.id);
        // There is no deactivate-reader service in the existing application.
        await prisma.student.update({ where: { id: student.id }, data: { isActive: false } });
      }
    } else {
      const professor = await registrationService.createProfessor({
        name: reader.name,
        email: reader.email,
        cpf: reader.cpf,
        registrationNumber: reader.registrationNumber,
        department: reader.department,
      }, librarian.id);
      professors.push(professor.id);
    }
  }

  const authorNames = ["Júlia Lopes de Almeida", "Machado de Assis", "Conceição Evaristo", "José de Alencar", "Carolina Maria de Jesus", "Paulo Freire", "Clarice Lispector", "Milton Santos"];
  const authorIds: string[] = [];
  for (let index = 0; index < authorNames.length; index += 1) {
    const author = await authorService.createAuthor({
      name: authorNames[index],
      nationality: "Brasileira",
      pseudonym: index === 1 ? "M. de Assis" : undefined,
      dateOfBirth: index % 2 === 0 ? `${1940 + index * 3}-04-12` : undefined,
      dateOfDeath: index === 1 || index === 3 ? `${1900 + index * 2}-09-20` : undefined,
      biography: `Autoria brasileira para cenários de busca e cadastro (${index + 1}).`,
    }, librarian.id);
    authorIds.push(author.id);
  }
  const genreNames = ["Romance", "Contos", "Educação", "História", "Sociologia", "Poesia", "Literatura brasileira", "Filosofia"];
  const genreIds: string[] = [];
  for (const name of genreNames) {
    const genre = await genreService.createGenre({
      name,
      description: `Categoria ${name.toLocaleLowerCase("pt-BR")} para demonstração.`,
    }, librarian.id);
    genreIds.push(genre.id);
  }

  const bookSpecs = [
    ["A biblioteca das marés", 2021, [0], [0, 6], 4],
    ["Caminhos de papel", 2018, [2], [1, 6], 3],
    ["Educação e liberdade", 2019, [5], [2, 7], 2],
    ["Cartografias do cotidiano", 2023, [7], [4, 3], 1],
    ["Vozes da cidade", 2020, [4, 2], [4, 1], 5],
    ["O jardim das palavras", 2017, [6], [0, 5], 1],
    ["Memórias do sertão", 2015, [3], [3, 0], 2],
    ["Leitura, escola e comunidade", 2024, [5, 2], [2, 4], 3],
    ["Pequeno atlas da imaginação", 2022, [0, 6], [5, 6], 4],
    ["Horizontes da pesquisa", 2021, [7], [3, 4], 2],
    ["Narrativas de passagem", 2016, [2], [1, 0], 1],
    ["Introdução à vida pública", 2025, [5], [7, 4], 2],
  ] as const;
  const books: { id: string; copies: { id: string; inventoryCode: string }[] }[] = [];
  for (const [index, [title, year, authorIndexes, genreIndexes, copyCount]] of bookSpecs.entries()) {
    const book = await bookService.createBook({
      title,
      isbn: validIsbn(index),
      publisher: ["Editora Horizonte", "Casa das Letras", "Edições do Campus"][index % 3],
      yearOfPublication: year,
      subTitle: index % 3 === 0 ? "Leituras e encontros" : undefined,
      edition: index % 2 === 0 ? "2ª edição" : undefined,
      numberOfPages: 120 + index * 37,
      language: index % 4 === 0 ? "Português" : undefined,
      synopsis: index % 3 === 0 ? `Obra de referência para exercitar buscas, filtros e circulação (${title}).` : undefined,
      authorIds: authorIndexes.map((authorIndex) => authorIds[authorIndex]),
      genreIds: genreIndexes.map((genreIndex) => genreIds[genreIndex]),
    }, librarian.id);
    const copies = await copyService.createCopies({
      bookId: book.id,
      copies: Array.from({ length: copyCount }, (_, copyIndex) => ({
        shelfLocation: `${String.fromCharCode(65 + (index % 5))}-${copyIndex + 1}`,
        conservationCondition: (["NEW", "GOOD", "FAIR", "POOR"] as const)[copyIndex % 4],
        observation: copyIndex === copyCount - 1 && index % 2 === 0 ? "Pequena marca na capa" : undefined,
      })),
      acquisitionDate: `${2023 + (index % 3)}-${String((index % 12) + 1).padStart(2, "0")}-05`,
      acquisitionMethod: index % 2 ? "Doação" : "Compra",
    }, librarian.id);
    books.push({ id: book.id, copies: copies.copies.map(({ id, inventoryCode }) => ({ id, inventoryCode })) });
  }

  // Inactive catalog records are kept because they exercise existing search
  // behavior. Creation and book relationships above still used active records.
  await prisma.author.update({ where: { id: authorIds[7] }, data: { isActive: false } });
  await prisma.genre.update({ where: { id: genreIds[7] }, data: { isActive: false } });

  const createLoan = async (bookIndex: number, copyIndex: number, type: "STUDENT" | "PROFESSOR", readerId: string) => {
    const item = books[bookIndex].copies[copyIndex];
    return loanService.createLoan({ readerId, readerType: type, inventoryCode: item.inventoryCode }, librarian.id);
  };
  const bookOneLoans = [
    await createLoan(0, 0, "STUDENT", students[0]),
    await createLoan(0, 1, "STUDENT", students[0]),
    await createLoan(0, 2, "STUDENT", students[1]),
    await createLoan(0, 3, "PROFESSOR", professors[1]),
  ];
  await createLoan(1, 0, "STUDENT", students[1]);
  await createLoan(3, 0, "STUDENT", students[2]);
  await createLoan(4, 0, "STUDENT", students[2]);
  await createLoan(4, 1, "PROFESSOR", professors[1]);
  await createLoan(5, 0, "STUDENT", students[3]);
  const returnedLoan = await createLoan(6, 0, "STUDENT", students[3]);

  await loanService.renewCopy({ inventoryCode: books[5].copies[0].inventoryCode }, librarian.id);
  await loanService.updateDueDate({
    loanId: bookOneLoans[1].id,
    newDueDate: dateString(relativeDate(45)),
    reason: "Ajuste de prazo para o cenário de busca por histórico",
  }, librarian.id);

  // These date changes establish deterministic overdue and returned examples;
  // the actual return and reservation transitions still go through LoanService.
  await prisma.loan.update({ where: { id: bookOneLoans[1].id }, data: { dueDate: relativeDate(-18) } });
  await prisma.loan.update({ where: { id: returnedLoan.id }, data: { dueDate: relativeDate(-10) } });
  await loanService.returnCopy({ inventoryCode: books[6].copies[0].inventoryCode }, librarian.id);

  for (const studentIndex of [0, 1, 2]) {
    await waitlistService.add({
      bookId: books[3].id,
      registrationNumber: `2024100${studentIndex + 1}`,
    }, librarian.id);
  }
  await waitlistService.add({ bookId: books[0].id, registrationNumber: "DOC-018" }, librarian.id);
  await prisma.loan.update({ where: { id: bookOneLoans[3].id }, data: { dueDate: relativeDate(-7) } });
  await loanService.returnCopy({ inventoryCode: books[0].copies[3].inventoryCode }, librarian.id);

  await bookDemandService.updateRule({ maxCopies: 4, minPressure: 1.5 });

  const [readerCount, bookCount, copyCount, activeLoanCount, waitlistCount] = await Promise.all([
    (async () => (await prisma.student.count()) + (await prisma.professor.count()))(),
    prisma.book.count(),
    prisma.copy.count(),
    prisma.loan.count({ where: { status: "IN_PROGRESS" } }),
    prisma.bookWaitlistEntry.count({ where: { status: { in: ["WAITING", "RESERVED"] } } }),
  ]);
  const [reservedCopyCount, renewedLoanCount, returnedOverdueCount, activeOverdueLoans] = await Promise.all([
    prisma.copy.count({ where: { status: "RESERVED" } }),
    prisma.loan.count({ where: { renewalCount: 1 } }),
    prisma.loan.count({ where: { status: "RETURNED", overdueDays: { gt: 0 } } }),
    loanService.searchOverdueLoans({}),
  ]);
  const waitingForBookFour = await waitlistService.list(books[3].id);
  if (
    readerCount !== 7 || bookCount !== 12 || copyCount !== 30 ||
    activeLoanCount !== 8 || waitlistCount !== 4 || reservedCopyCount !== 1 ||
    renewedLoanCount !== 1 || returnedOverdueCount !== 2 ||
    activeOverdueLoans.length !== 1 || waitingForBookFour.length !== 3
  ) {
    throw new Error("DEMO_SCENARIO_INVARIANT_FAILED");
  }
  console.info("Demo database ready through Electron services: 7 readers, 8 authors, 8 genres, 12 books, 30 copies, 8 active loans and 4 active waitlist entries.");
  console.info("Demo librarian: Marina Costa. Open with `npm run dev:demo`; no login is required.");
}

main().catch((error: unknown) => {
  console.error("Could not prepare the demo database:", error);
  process.exitCode = 1;
}).finally(async () => {
  if (prisma) await prisma.$disconnect();
});
