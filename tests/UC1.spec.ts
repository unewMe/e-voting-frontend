import { expect, test } from "@playwright/test";

test("podstawowy przypadek", async ({ page }) => {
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
  await page.route("**/voting-cards", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 43,
          year: 2024,
          votingType: "burmistrz",
          instriuctions:
            "Aby oddać głos, wybierz jednego kandydata. Możesz również oddać nieważny głos.",
          title: "Wybory na burmistrza",
          cardAssignment: [],
          hasVoted: false,
        },
      ]),
    }),
  );
  await page.route("**/voting-cards/43", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        id: 43,
        year: 2024,
        votingType: "burmistrz",
        instriuctions:
          "Aby oddać głos, wybierz jednego kandydata. Możesz również oddać nieważny głos.",
        title: "Wybory na burmistrza",
        cardAssignment: [
          {
            numberOnCard: 1,
            candidate: {
              id: 2,
              firstName: "Jan",
              lastName: "Kowalski",
              party: "Partia A",
              electionProgram: "Program A",
            },
          },
          {
            numberOnCard: 2,
            candidate: {
              id: 1,
              firstName: "Anna",
              lastName: "Nowak",
              party: "Partia B",
              electionProgram: "Program B",
            },
          },
        ],
        hasVoted: false,
      }),
    }),
  );

  await page.route("**/vote", (route) =>
    route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({ message: "Vote successfully recorded" }),
    }),
  );

  await page.goto("http://localhost:5173/login");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "PESEL" })).toBeVisible();
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await expect(page.getByRole("link", { name: "Wyborca" })).toBeVisible();
  await page.getByRole("link", { name: "Wyborca" }).click();
  await page.getByRole("link", { name: "Wybory na burmistrza" }).click();
  await expect(
    page.getByRole("row", { name: "Jan Kowalski Partia A" }),
  ).toBeVisible();
  await expect(
    page.getByRole("row", { name: "Anna Nowak Partia B" }),
  ).toBeVisible();
  await page
    .getByRole("row", { name: "Jan Kowalski Partia A" })
    .getByRole("checkbox")
    .click();
  await expect(page.getByRole("button", { name: "Oddaj głos" })).toBeVisible();
  await page.getByRole("button", { name: "Oddaj głos" }).click();
  await expect(page.getByText("Pomyślnie oddano głos")).toBeVisible();
  await page.getByRole("button", { name: "Powrót" }).click();
  await expect(
    page.getByRole("heading", { name: "wybierz role" }),
  ).toBeVisible();
  await page.close();
});

test("brak kart do głosowania", async ({ page }) => {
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
  await page.route("**/voting-cards", (route) =>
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
  await expect(page.getByRole("link", { name: "Wyborca" })).toBeVisible();
  await page.getByRole("link", { name: "Wyborca" }).click();
  await expect(page.getByRole("heading", { name: "Głosowania" })).toBeVisible();
  await expect(page.getByText("Brak kart do głosowania")).toBeVisible();
  await page.close();
});

test("Nieprawidłowa karta", async ({ page }) => {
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
  await page.route("**/voting-cards", (route) =>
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
  await expect(page.getByRole("link", { name: "Wyborca" })).toBeVisible();
  await page.goto("http://localhost:5173/voting-cards/100");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await page.close();
});

test("Anulowanie w ostatnim momencie", async ({ page }) => {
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
  await page.route("**/voting-cards", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 43,
          year: 2024,
          votingType: "burmistrz",
          instriuctions:
            "Aby oddać głos, wybierz jednego kandydata. Możesz również oddać nieważny głos.",
          title: "Wybory na burmistrza",
          cardAssignment: [],
          hasVoted: false,
        },
      ]),
    }),
  );
  await page.route("**/voting-cards/43", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        id: 43,
        year: 2024,
        votingType: "burmistrz",
        instriuctions:
          "Aby oddać głos, wybierz jednego kandydata. Możesz również oddać nieważny głos.",
        title: "Wybory na burmistrza",
        cardAssignment: [
          {
            numberOnCard: 1,
            candidate: {
              id: 2,
              firstName: "Jan",
              lastName: "Kowalski",
              party: "Partia A",
              electionProgram: "Program A",
            },
          },
          {
            numberOnCard: 2,
            candidate: {
              id: 1,
              firstName: "Anna",
              lastName: "Nowak",
              party: "Partia B",
              electionProgram: "Program B",
            },
          },
        ],
        hasVoted: false,
      }),
    }),
  );

  await page.route("**/vote", (route) =>
    route.fulfill({
      status: 201,
      contentType: "application/json",
      body: JSON.stringify({ message: "Vote successfully recorded" }),
    }),
  );

  await page.goto("http://localhost:5173/login");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "PESEL" })).toBeVisible();
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await expect(page.getByRole("link", { name: "Wyborca" })).toBeVisible();
  await page.getByRole("link", { name: "Wyborca" }).click();
  await page.getByRole("link", { name: "Wybory na burmistrza" }).click();
  await expect(
    page.getByRole("row", { name: "Jan Kowalski Partia A" }),
  ).toBeVisible();
  await expect(
    page.getByRole("row", { name: "Anna Nowak Partia B" }),
  ).toBeVisible();
  await page
    .getByRole("row", { name: "Jan Kowalski Partia A" })
    .getByRole("checkbox")
    .click();
  await page.getByRole("button", { name: "Anuluj" }).click();
  await expect(page.getByText("Anulowano oddawanie głosu.")).toBeVisible();
  await page.getByRole("button", { name: "Powrót" }).click();
  await expect(
    page.getByRole("heading", { name: "wybierz role" }),
  ).toBeVisible();
  await page.close();
});

test("Próba zagłosowania na kartę która jest juz zaglosowana", async ({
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
  await page.route("**/voting-cards", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 43,
          year: 2024,
          votingType: "burmistrz",
          instriuctions:
            "Aby oddać głos, wybierz jednego kandydata. Możesz również oddać nieważny głos.",
          title: "Wybory na burmistrza",
          cardAssignment: [],
          hasVoted: true,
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
  await expect(page.getByRole("link", { name: "Wyborca" })).toBeVisible();
  await page.getByRole("link", { name: "Wyborca" }).click();
  await expect(page.getByText("Wybory na burmistrza")).toBeDisabled();
  await page.close();
});

test("Pejdynczy blad przy zapisie", async ({ page }) => {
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
  await page.route("**/voting-cards", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 43,
          year: 2024,
          votingType: "burmistrz",
          instriuctions:
            "Aby oddać głos, wybierz jednego kandydata. Możesz również oddać nieważny głos.",
          title: "Wybory na burmistrza",
          cardAssignment: [],
          hasVoted: false,
        },
      ]),
    }),
  );
  await page.route("**/voting-cards/43", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        id: 43,
        year: 2024,
        votingType: "burmistrz",
        instriuctions:
          "Aby oddać głos, wybierz jednego kandydata. Możesz również oddać nieważny głos.",
        title: "Wybory na burmistrza",
        cardAssignment: [
          {
            numberOnCard: 1,
            candidate: {
              id: 2,
              firstName: "Jan",
              lastName: "Kowalski",
              party: "Partia A",
              electionProgram: "Program A",
            },
          },
          {
            numberOnCard: 2,
            candidate: {
              id: 1,
              firstName: "Anna",
              lastName: "Nowak",
              party: "Partia B",
              electionProgram: "Program B",
            },
          },
        ],
        hasVoted: false,
      }),
    }),
  );

  let voteAttempt = 0;
  await page.route("**/vote", (route) => {
    voteAttempt++;
    if (voteAttempt === 1) {
      return route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ message: "Internal Server Error" }),
      });
    } else {
      return route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({ message: "Vote successfully recorded" }),
      });
    }
  });

  await page.goto("http://localhost:5173/login");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "PESEL" })).toBeVisible();
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await expect(page.getByRole("link", { name: "Wyborca" })).toBeVisible();
  await page.getByRole("link", { name: "Wyborca" }).click();
  await page.getByRole("link", { name: "Wybory na burmistrza" }).click();
  await expect(
    page.getByRole("row", { name: "Jan Kowalski Partia A" }),
  ).toBeVisible();
  await expect(
    page.getByRole("row", { name: "Anna Nowak Partia B" }),
  ).toBeVisible();
  await page
    .getByRole("row", { name: "Jan Kowalski Partia A" })
    .getByRole("checkbox")
    .click();
  await expect(page.getByRole("button", { name: "Oddaj głos" })).toBeVisible();
  await page.getByRole("button", { name: "Oddaj głos" }).click();
  await page.waitForTimeout(1000);
  await expect(
    page.getByText("Wystąpił błąd, ponawianie... Promimy czekać"),
  ).toBeVisible();
  await page.waitForTimeout(3000);
  await expect(page.getByText("Głos został oddany pomyślnie")).toBeVisible();
  await page.getByRole("button", { name: "Powrót" }).click();
  await expect(
    page.getByRole("heading", { name: "wybierz role" }),
  ).toBeVisible();
  await page.close();
});

test("brak kart do głosowania", async ({ page }) => {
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
  await page.route("**/voting-cards", (route) =>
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
  await expect(page.getByRole("link", { name: "Wyborca" })).toBeVisible();
  await page.getByRole("link", { name: "Wyborca" }).click();
  await expect(page.getByRole("heading", { name: "Głosowania" })).toBeVisible();
  await expect(page.getByText("Brak kart do głosowania")).toBeVisible();
  await page.close();
});

test("Podwójny blad przy zapisie", async ({ page }) => {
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
  await page.route("**/voting-cards", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        {
          id: 43,
          year: 2024,
          votingType: "burmistrz",
          instriuctions:
            "Aby oddać głos, wybierz jednego kandydata. Możesz również oddać nieważny głos.",
          title: "Wybory na burmistrza",
          cardAssignment: [],
          hasVoted: false,
        },
      ]),
    }),
  );
  await page.route("**/voting-cards/43", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        id: 43,
        year: 2024,
        votingType: "burmistrz",
        instriuctions:
          "Aby oddać głos, wybierz jednego kandydata. Możesz również oddać nieważny głos.",
        title: "Wybory na burmistrza",
        cardAssignment: [
          {
            numberOnCard: 1,
            candidate: {
              id: 2,
              firstName: "Jan",
              lastName: "Kowalski",
              party: "Partia A",
              electionProgram: "Program A",
            },
          },
          {
            numberOnCard: 2,
            candidate: {
              id: 1,
              firstName: "Anna",
              lastName: "Nowak",
              party: "Partia B",
              electionProgram: "Program B",
            },
          },
        ],
        hasVoted: false,
      }),
    }),
  );

  await page.route("**/vote", (route) => {
    return route.fulfill({
      status: 500,
      contentType: "application/json",
      body: JSON.stringify({
        message: "Nie udało się zapisać głosu",
        statusCode: 500,
      }),
    });
  });

  await page.goto("http://localhost:5173/login");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "PESEL" })).toBeVisible();
  await page.getByRole("textbox", { name: "PESEL" }).click();
  await page.getByRole("textbox", { name: "PESEL" }).fill("99999999999");
  await page.getByRole("button", { name: "Zaloguj się" }).click();
  await expect(page.getByRole("link", { name: "Wyborca" })).toBeVisible();
  await page.getByRole("link", { name: "Wyborca" }).click();
  await page.getByRole("link", { name: "Wybory na burmistrza" }).click();
  await expect(
    page.getByRole("row", { name: "Jan Kowalski Partia A" }),
  ).toBeVisible();
  await expect(
    page.getByRole("row", { name: "Anna Nowak Partia B" }),
  ).toBeVisible();
  await page
    .getByRole("row", { name: "Jan Kowalski Partia A" })
    .getByRole("checkbox")
    .click();
  await expect(page.getByRole("button", { name: "Oddaj głos" })).toBeVisible();
  await page.getByRole("button", { name: "Oddaj głos" }).click();
  await page.waitForTimeout(1000);
  await expect(
    page.getByText("Wystąpił błąd, ponawianie... Promimy czekać"),
  ).toBeVisible();
  await page.waitForTimeout(3000);
  await expect(page.getByText("Nie udało się zapisać głosu")).toBeVisible();
  await page.getByRole("button", { name: "Powrót" }).click();
  await expect(
    page.getByRole("heading", { name: "wybierz role" }),
  ).toBeVisible();
  await page.close();
});

test("Czy wymaga logowania", async ({ page }) => {
  await page.goto("http://localhost:5173/voting-cards/43");
  await expect(page.getByRole("button", { name: "Zaloguj się" })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "PESEL" })).toBeVisible();
  await page.close();
});
