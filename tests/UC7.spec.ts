import { expect, test } from "@playwright/test";

test("Dodanie komitetu w przypadku braku uwczesnego przypisania", async ({
  page,
}) => {
  await page.route("**/auth/login", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        pesel: "99999999999",
        roles: ["administrator", "board-member", "voter"],
        access_token: "fsdafasdfjsanfd",
      }),
    }),
  );

  await page.route("**/election-committees", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        { id: 3, name: "Wielki Komitet" },
        { id: 4, name: "Potężny Komitet" },
      ]),
    }),
  );

  await page.route("**/candidates", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 1,
          firstName: "Jan",
          lastName: "Kowalski",
          party: "Partia A",
          electionProgram: "Poprawa edukacji i opieki zdrowotnej.",
          electionCommittee: null,
        },
        {
          id: 2,
          firstName: "Anna",
          lastName: "Nowak",
          party: "Partia B",
          electionProgram: "Wzrost gospodarczy i tworzenie miejsc pracy.",
          electionCommittee: {
            id: 3,
            name: "Wielki Komitet",
          },
        },
      ]),
    }),
  );
  await page.route("**/candidates/1/committee", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
    }),
  );
  await page.goto("http://localhost:5173/login");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "PESEL" })).toBeVisible();
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.getByRole("link", { name: "Członek komisji" }).click();
  await expect(page.getByText("Wybierz obszar zarządzania")).toBeVisible();
  await page.getByRole("link", { name: "Kandydaci" }).click();
  await expect(
    page.getByRole("row", { name: "Jan Kowalski Brak Edytuj >" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Edytuj >" }).nth(1).click();
  await page
    .getByRole("combobox", { name: "Wybierz komitet wyborczy" })
    .click();
  await page.getByRole("option", { name: "Potężny Komitet" }).click();
  await page.getByText("Zapisz zmiany").click();
  await expect(page.getByText("Pomyslnie wykonano operację.")).toBeVisible();
  await page.getByRole("button", { name: "Powrót" }).click();
  await expect(
    page.getByRole("heading", { name: "wybierz role" }),
  ).toBeVisible();
  await page.close();
});

test("Zmiana przypisania komitetu", async ({ page }) => {
  await page.route("**/auth/login", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        pesel: "99999999999",
        roles: ["administrator", "board-member", "voter"],
        access_token: "fsdafasdfjsanfd",
      }),
    }),
  );

  await page.route("**/election-committees", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        { id: 3, name: "Wielki Komitet" },
        { id: 4, name: "Potężny Komitet" },
      ]),
    }),
  );

  await page.route("**/candidates", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 1,
          firstName: "Jan",
          lastName: "Kowalski",
          party: "Partia A",
          electionProgram: "Poprawa edukacji i opieki zdrowotnej.",
          electionCommittee: null,
        },
        {
          id: 2,
          firstName: "Anna",
          lastName: "Nowak",
          party: "Partia B",
          electionProgram: "Wzrost gospodarczy i tworzenie miejsc pracy.",
          electionCommittee: {
            id: 3,
            name: "Wielki Komitet",
          },
        },
      ]),
    }),
  );
  await page.route("**/candidates/2/committee", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
    }),
  );
  await page.goto("http://localhost:5173/login");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "PESEL" })).toBeVisible();
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.getByRole("link", { name: "Członek komisji" }).click();
  await expect(page.getByText("Wybierz obszar zarządzania")).toBeVisible();
  await page.getByRole("link", { name: "Kandydaci" }).click();
  await expect(
    page.getByRole("row", { name: "Anna Nowak Wielki Komitet Edytuj >" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Edytuj >" }).nth(2).click();
  await page
    .getByRole("combobox", { name: "Wybierz komitet wyborczy" })
    .click();
  await page.getByRole("option", { name: "Potężny Komitet" }).click();
  await page.getByText("Zapisz zmiany").click();
  await expect(page.getByText("Pomyslnie wykonano operację.")).toBeVisible();
  await page.getByRole("button", { name: "Powrót" }).click();
  await expect(
    page.getByRole("heading", { name: "wybierz role" }),
  ).toBeVisible();
  await page.close();
});

test("Usunięcie przypisania (czyli ustawienie komitetu na „brak”)", async ({
  page,
}) => {
  await page.route("**/auth/login", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        pesel: "99999999999",
        roles: ["administrator", "board-member", "voter"],
        access_token: "fsdafasdfjsanfd",
      }),
    }),
  );

  await page.route("**/election-committees", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        { id: 3, name: "Wielki Komitet" },
        { id: 4, name: "Potężny Komitet" },
      ]),
    }),
  );

  await page.route("**/candidates", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 1,
          firstName: "Jan",
          lastName: "Kowalski",
          party: "Partia A",
          electionProgram: "Poprawa edukacji i opieki zdrowotnej.",
          electionCommittee: null,
        },
        {
          id: 2,
          firstName: "Anna",
          lastName: "Nowak",
          party: "Partia B",
          electionProgram: "Wzrost gospodarczy i tworzenie miejsc pracy.",
          electionCommittee: {
            id: 3,
            name: "Wielki Komitet",
          },
        },
      ]),
    }),
  );
  await page.route("**/candidates/2/committee", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
    }),
  );
  await page.goto("http://localhost:5173/login");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "PESEL" })).toBeVisible();
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.getByRole("link", { name: "Członek komisji" }).click();
  await expect(page.getByText("Wybierz obszar zarządzania")).toBeVisible();
  await page.getByRole("link", { name: "Kandydaci" }).click();
  await expect(
    page.getByRole("row", { name: "Anna Nowak Wielki Komitet Edytuj >" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Edytuj >" }).nth(2).click();
  await page
    .getByRole("combobox", { name: "Wybierz komitet wyborczy" })
    .click();
  await page.getByRole("option", { name: "Brak" }).click();
  await page.getByText("Zapisz zmiany").click();
  await expect(page.getByText("Pomyslnie wykonano operację.")).toBeVisible();
  await page.getByRole("button", { name: "Powrót" }).click();
  await expect(
    page.getByRole("heading", { name: "wybierz role" }),
  ).toBeVisible();
  await page.close();
});

test("Brak dostępnych komitetów", async ({ page }) => {
  await page.route("**/auth/login", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        pesel: "99999999999",
        roles: ["administrator", "board-member", "voter"],
        access_token: "fsdafasdfjsanfd",
      }),
    }),
  );

  await page.route("**/election-committees", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([]),
    }),
  );

  await page.route("**/candidates", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 1,
          firstName: "Jan",
          lastName: "Kowalski",
          party: "Partia A",
          electionProgram: "Poprawa edukacji i opieki zdrowotnej.",
          electionCommittee: null,
        },
        {
          id: 2,
          firstName: "Anna",
          lastName: "Nowak",
          party: "Partia B",
          electionProgram: "Wzrost gospodarczy i tworzenie miejsc pracy.",
          electionCommittee: null,
        },
      ]),
    }),
  );

  await page.goto("http://localhost:5173/login");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "PESEL" })).toBeVisible();
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.getByRole("link", { name: "Członek komisji" }).click();
  await expect(page.getByText("Wybierz obszar zarządzania")).toBeVisible();
  await page.getByRole("link", { name: "Kandydaci" }).click();
  await expect(
    page.getByRole("row", { name: "Anna Nowak Brak Edytuj >" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Edytuj >" }).nth(2).click();
  await expect(
    page.getByText(
      "Brak komitetów wyborczych. Wysłano zgłoszenie do administratora",
    ),
  ).toBeVisible();
  await page.close();
});

test("Anulowanie przypisania w trakcie edycji", async ({ page }) => {
  await page.route("**/auth/login", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        pesel: "99999999999",
        roles: ["administrator", "board-member", "voter"],
        access_token: "fsdafasdfjsanfd",
      }),
    }),
  );

  await page.route("**/election-committees", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        { id: 3, name: "Wielki Komitet" },
        { id: 4, name: "Potężny Komitet" },
      ]),
    }),
  );

  await page.route("**/candidates", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 1,
          firstName: "Jan",
          lastName: "Kowalski",
          party: "Partia A",
          electionProgram: "Poprawa edukacji i opieki zdrowotnej.",
          electionCommittee: null,
        },
        {
          id: 2,
          firstName: "Anna",
          lastName: "Nowak",
          party: "Partia B",
          electionProgram: "Wzrost gospodarczy i tworzenie miejsc pracy.",
          electionCommittee: {
            id: 3,
            name: "Wielki Komitet",
          },
        },
      ]),
    }),
  );

  await page.goto("http://localhost:5173/login");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "PESEL" })).toBeVisible();
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.getByRole("link", { name: "Członek komisji" }).click();
  await expect(page.getByText("Wybierz obszar zarządzania")).toBeVisible();
  await page.getByRole("link", { name: "Kandydaci" }).click();
  await expect(
    page.getByRole("row", { name: "Jan Kowalski Brak Edytuj >" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Edytuj >" }).nth(1).click();
  await page
    .getByRole("combobox", { name: "Wybierz komitet wyborczy" })
    .click();
  await page.getByRole("option", { name: "Potężny Komitet" }).click();
  await page.getByText("Anuluj").click();
  await expect(page.getByText("Anulowano operację")).toBeVisible();
  await page.getByRole("button", { name: "Powrót" }).click();
  await expect(
    page.getByRole("heading", { name: "wybierz role" }),
  ).toBeVisible();
  await page.close();
});
