import { expect, test } from "@playwright/test";

test("Wszystkie okręgi mają kandydatów", async ({ page }) => {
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
  let attempts = 0;
  await page.route("**/user-messages", (route) => {
    attempts++;
    if (attempts === 1) {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            id: 1,
            message: `Poprawnie utworzono kartę do głosowania id: 1 z 5 kandydatami`,
            isRead: false,
            isDangerous: false,
            indetifier: `success-voting-card-creation-votingCardId-1-len-5`,
          },
          {
            id: 2,
            message: `Poprawnie utworzono kartę do głosowania id: 2 z 5 kandydatami`,
            isRead: false,
            isDangerous: false,
            indetifier: `success-voting-card-creation-votingCardId-2-len-5`,
          },
        ]),
      });
    } else {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            id: 2,
            message: `Poprawnie utworzono kartę do głosowania id: 2 z 5 kandydatami`,
            isRead: false,
            isDangerous: false,
            indetifier: `success-voting-card-creation-votingCardId-2-len-5`,
          },
        ]),
      });
    }
  });

  await page.route("**/user-messages/1", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({}),
    }),
  );

  await page.goto("http://localhost:5173/login");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "PESEL" })).toBeVisible();
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.getByRole("button", { name: "Administrator" }).click();
  await expect(
    page.getByRole("heading", { name: "Wybierz obszar zarządzania" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Poprawnie utworzono kartę do głosowania id: 2 z 5 kandydatami",
    ),
  ).toBeVisible();
  await page
    .getByText("Poprawnie utworzono kartę do głosowania id: 1 z 5 kandydatami")
    .click();
  await page.getByRole("button", { name: "×" }).first().click();
  await expect(
    page.getByText(
      "Poprawnie utworzono kartę do głosowania id: 1 z 5 kandydatami",
    ),
  ).not.toBeVisible();
  await expect(
    page.getByText(
      "Poprawnie utworzono kartę do głosowania id: 2 z 5 kandydatami",
    ),
  ).toBeVisible();
  await page.close();
});

test("Komunikat o braku kandydatów", async ({ page }) => {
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
  let attempts = 0;
  await page.route("**/user-messages", (route) => {
    attempts++;
    if (attempts === 1) {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            id: 1,
            message:
              "Błąd generacji karty do głosowania. Wykryto brak kandydatów w okręgu id: 1",
            isRead: false,
            isDangerous: true,
            indetifier: "error-0-candidates-in-id-1",
          },
          {
            id: 2,
            message: `Poprawnie utworzono kartę do głosowania id: 2 z 5 kandydatami`,
            isRead: false,
            isDangerous: false,
            indetifier: `success-voting-card-creation-votingCardId-2-len-5`,
          },
        ]),
      });
    } else {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            id: 2,
            message: `Poprawnie utworzono kartę do głosowania id: 2 z 5 kandydatami`,
            isRead: false,
            isDangerous: false,
            indetifier: `success-voting-card-creation-votingCardId-2-len-5`,
          },
        ]),
      });
    }
  });

  await page.route("**/user-messages/1", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({}),
    }),
  );

  await page.goto("http://localhost:5173/login");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "PESEL" })).toBeVisible();
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.getByRole("button", { name: "Administrator" }).click();
  await expect(
    page.getByRole("heading", { name: "Wybierz obszar zarządzania" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Poprawnie utworzono kartę do głosowania id: 2 z 5 kandydatami",
    ),
  ).toBeVisible();
  await page
    .getByText(
      "Błąd generacji karty do głosowania. Wykryto brak kandydatów w okręgu id: 1",
    )
    .click();
  await page.getByRole("button", { name: "×" }).first().click();
  await expect(
    page.getByText(
      "Błąd generacji karty do głosowania. Wykryto brak kandydatów w okręgu id: 1",
    ),
  ).not.toBeVisible();
  await expect(
    page.getByText(
      "Poprawnie utworzono kartę do głosowania id: 2 z 5 kandydatami",
    ),
  ).toBeVisible();
  await page.close();
});

test("Komunikat o problemie podczas tworzenia karty", async ({ page }) => {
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
  let attempts = 0;
  await page.route("**/user-messages", (route) => {
    attempts++;
    if (attempts === 1) {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            id: 1,
            message:
              "Utworzono kartę do głosowania id: 1; ale nie spełnia wymaganych reguł. Zweryfikuj i popraw ręcznie",
            isRead: false,
            isDangerous: true,
            indetifier: "not-so-success-voting-card-creation-votingCardId-1",
          },
          {
            id: 2,
            message: `Poprawnie utworzono kartę do głosowania id: 2 z 5 kandydatami`,
            isRead: false,
            isDangerous: false,
            indetifier: `success-voting-card-creation-votingCardId-2-len-5`,
          },
        ]),
      });
    } else {
      return route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify([
          {
            id: 2,
            message: `Poprawnie utworzono kartę do głosowania id: 2 z 5 kandydatami`,
            isRead: false,
            isDangerous: false,
            indetifier: `success-voting-card-creation-votingCardId-2-len-5`,
          },
        ]),
      });
    }
  });

  await page.route("**/user-messages/1", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({}),
    }),
  );

  await page.goto("http://localhost:5173/login");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "PESEL" })).toBeVisible();
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.getByRole("button", { name: "Administrator" }).click();
  await expect(
    page.getByRole("heading", { name: "Wybierz obszar zarządzania" }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "Poprawnie utworzono kartę do głosowania id: 2 z 5 kandydatami",
    ),
  ).toBeVisible();
  await page
    .getByText(
      "Utworzono kartę do głosowania id: 1; ale nie spełnia wymaganych reguł. Zweryfikuj i popraw ręcznie",
    )
    .click();
  await page.getByRole("button", { name: "×" }).first().click();
  await expect(
    page.getByText(
      "Utworzono kartę do głosowania id: 1; ale nie spełnia wymaganych reguł. Zweryfikuj i popraw ręcznie",
    ),
  ).not.toBeVisible();
  await expect(
    page.getByText(
      "Poprawnie utworzono kartę do głosowania id: 2 z 5 kandydatami",
    ),
  ).toBeVisible();
  await page.close();
});

test("Brak komunikatów użytkownika", async ({ page }) => {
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

  await page.route("**/user-messages", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([]),
    }),
  );

  await page.goto("http://localhost:5173/login");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "PESEL" })).toBeVisible();
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await page.getByRole("button", { name: "Administrator" }).click();
  await expect(
    page.getByRole("heading", { name: "Wybierz obszar zarządzania" }),
  ).toBeVisible();
  await expect(page.getByRole("alert")).not.toBeVisible();
  await page.close();
});
