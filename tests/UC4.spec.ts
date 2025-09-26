import { expect, test } from "@playwright/test";

test("Brak okręgów", async ({ page }) => {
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

  await page.route("**/election-boards", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([]),
    }),
  );

  await page.route("**/user-messages", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([]),
    }),
  );

  await page.goto("http://localhost:5173/login");
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.getByRole("button", { name: "Administrator" }).click();
  await page.getByRole("link", { name: "Komisje Wyborcze" }).click();
  await expect(page.getByText("Brak komisji wyborczych")).toBeVisible();
});

test("Dodanie przypisania", async ({ page }) => {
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

  await page.route("**/election-boards", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        { id: 1, address: "ul. Rakowa 12", number: 22, constituencies: [] },
        { id: 2, address: "ul. Majowa", number: 101, constituencies: [] },
      ]),
    }),
  );

  await page.route("**/election-boards/1", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        id: 2,
        address: "ul. Rakowa 12",
        number: 22,
        constituencies: [],
      }),
    }),
  );

  await page.route("**/constituency", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 1,
          constituencyNumber: 1,
          name: "Constituency nr. 1",
          votingType: "wojt",
        },
        {
          id: 2,
          constituencyNumber: 2,
          name: "Constituency nr. 2",
          votingType: "wojt",
        },
      ]),
    }),
  );
  await page.route("http://localhost:3000/election-boards/2", (route) => {
    if (route.request().method() === "PATCH") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
      });
    } else {
      return route.continue();
    }
  });

  await page.route("**/user-messages", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([]),
    }),
  );

  await page.goto("http://localhost:5173/login");
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.getByRole("button", { name: "Administrator" }).click();
  await page.getByRole("link", { name: "Komisje Wyborcze" }).click();
  await expect(
    page.getByRole("cell", { name: "Lista (0)" }).first(),
  ).toBeVisible();
  await page.getByRole("button", { name: "Lista" }).first().click();
  await expect(
    page.getByRole("heading", { name: "Okręgi wyborcze w komisji numer" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Dodaj Okręg" }).click();
  await page
    .getByRole("combobox", { name: "Nr okręgu - nazwa - rodzaj gł" })
    .click();
  await page
    .getByRole("option", { name: "- Constituency nr. 2 - wojt" })
    .click();
  await page.getByText("Dodaj okręg", { exact: true }).click();
  await expect(page.getByText("Pomyślnie dodano okręg")).toBeVisible();
  await page.getByText("Powrót").click();
  await expect(page.getByText("Wybierz role")).toBeVisible();
});

test("Zmiana przypisania", async ({ page }) => {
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

  await page.route("**/election-boards", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 1,
          address: "ul. Rakowa 12",
          number: 22,
          constituencies: [
            {
              id: 2,
              constituencyNumber: 2,
              name: "Constituency nr. 2",
              votingType: "wojt",
            },
          ],
        },
        { id: 2, address: "ul. Majowa", number: 101, constituencies: [] },
      ]),
    }),
  );

  await page.route("**/election-boards/1", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        id: 2,
        address: "ul. Rakowa 12",
        number: 22,
        constituencies: [
          {
            id: 2,
            constituencyNumber: 2,
            name: "Constituency nr. 2",
            votingType: "wojt",
          },
        ],
      }),
    }),
  );

  await page.route("**/constituency", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 1,
          constituencyNumber: 1,
          name: "Constituency nr. 1",
          votingType: "wojt",
        },
        {
          id: 2,
          constituencyNumber: 2,
          name: "Constituency nr. 2",
          votingType: "wojt",
        },
      ]),
    }),
  );
  await page.route("http://localhost:3000/election-boards/2", (route) => {
    if (route.request().method() === "PATCH") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
      });
    } else {
      return route.continue();
    }
  });

  await page.route("**/user-messages", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([]),
    }),
  );

  await page.goto("http://localhost:5173/login");
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.getByRole("button", { name: "Administrator" }).click();
  await page.getByRole("link", { name: "Komisje Wyborcze" }).click();
  await expect(
    page.getByRole("cell", { name: "Lista (1)" }).first(),
  ).toBeVisible();
  await page.getByRole("button", { name: "Lista" }).first().click();
  await expect(
    page.getByRole("heading", { name: "Okręgi wyborcze w komisji numer" }),
  ).toBeVisible();
  await expect(
    page.getByRole("cell", { name: "Constituency nr. 2" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Edycja" }).click();
  await page.getByRole("combobox", { name: "Nr okręgu" }).click();
  await page.getByRole("option", { name: "Komisja 22" }).click();
  await page.getByText("Zapisz zmiany").click();
  await page
    .getByRole("cell", { name: "Edycja Usuwanie" })
    .getByRole("paragraph")
    .click();
  await page
    .getByRole("cell", { name: "Edycja Usuwanie" })
    .getByRole("paragraph")
    .click();
  await page.getByRole("table").getByRole("button", { name: "Powrót" }).click();
});

test("Anulowanie przypisania", async ({ page }) => {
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

  await page.route("**/election-boards", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        { id: 1, address: "ul. Rakowa 12", number: 22, constituencies: [] },
        { id: 2, address: "ul. Majowa", number: 101, constituencies: [] },
      ]),
    }),
  );

  await page.route("**/election-boards/1", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        id: 2,
        address: "ul. Rakowa 12",
        number: 22,
        constituencies: [],
      }),
    }),
  );

  await page.route("**/constituency", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 1,
          constituencyNumber: 1,
          name: "Constituency nr. 1",
          votingType: "wojt",
        },
        {
          id: 2,
          constituencyNumber: 2,
          name: "Constituency nr. 2",
          votingType: "wojt",
        },
      ]),
    }),
  );
  await page.route("http://localhost:3000/election-boards/2", (route) => {
    if (route.request().method() === "PATCH") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
      });
    } else {
      return route.continue();
    }
  });

  await page.route("**/user-messages", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([]),
    }),
  );

  await page.goto("http://localhost:5173/login");
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.getByRole("button", { name: "Administrator" }).click();
  await page.getByRole("link", { name: "Komisje Wyborcze" }).click();
  await expect(
    page.getByRole("cell", { name: "Lista (0)" }).first(),
  ).toBeVisible();
  await page.getByRole("button", { name: "Lista" }).first().click();
  await expect(
    page.getByRole("heading", { name: "Okręgi wyborcze w komisji numer" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Dodaj Okręg" }).click();
  await page
    .getByRole("combobox", { name: "Nr okręgu - nazwa - rodzaj gł" })
    .click();
  await page
    .getByRole("option", { name: "- Constituency nr. 2 - wojt" })
    .click();
  await page.getByText("Anuluj", { exact: true }).click();
  await expect(page.getByText("Anulowano operację")).toBeVisible();
  await page.getByText("Powrót").click();
  await expect(page.getByText("Wybierz role")).toBeVisible();
});

test("Usunięcie przypisania", async ({ page }) => {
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

  await page.route("**/election-boards", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 1,
          address: "ul. Rakowa 12",
          number: 22,
          constituencies: [
            {
              id: 2,
              constituencyNumber: 2,
              name: "Constituency nr. 2",
              votingType: "wojt",
            },
          ],
        },
        { id: 2, address: "ul. Majowa", number: 101, constituencies: [] },
      ]),
    }),
  );

  await page.route("**/election-boards/1", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        id: 2,
        address: "ul. Rakowa 12",
        number: 22,
        constituencies: [
          {
            id: 2,
            constituencyNumber: 2,
            name: "Constituency nr. 2",
            votingType: "wojt",
          },
        ],
      }),
    }),
  );

  await page.route("**/constituency", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 1,
          constituencyNumber: 1,
          name: "Constituency nr. 1",
          votingType: "wojt",
        },
        {
          id: 2,
          constituencyNumber: 2,
          name: "Constituency nr. 2",
          votingType: "wojt",
        },
      ]),
    }),
  );
  await page.route("http://localhost:3000/election-boards/2", (route) => {
    if (route.request().method() === "PATCH") {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
      });
    } else {
      return route.continue();
    }
  });

  await page.route("**/user-messages", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([]),
    }),
  );

  await page.goto("http://localhost:5173/login");
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.getByRole("button", { name: "Administrator" }).click();
  await page.getByRole("link", { name: "Komisje Wyborcze" }).click();
  await expect(
    page.getByRole("cell", { name: "Lista (1)" }).first(),
  ).toBeVisible();
  await page.getByRole("button", { name: "Lista" }).first().click();
  await expect(
    page.getByRole("heading", { name: "Okręgi wyborcze w komisji numer" }),
  ).toBeVisible();
  await expect(
    page.getByRole("cell", { name: "Constituency nr. 2" }),
  ).toBeVisible();
  page.once("dialog", async (dialog) => {
    await dialog.dismiss();
  });
  await page.getByRole("button", { name: "Usuwanie" }).click();
  await page.goto("http://localhost:5173/");
});
