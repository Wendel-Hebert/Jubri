import { expect, test, type Page } from "@playwright/test";

/** From the checkout, uses the made-up account that the sign-in form comes filled with. */
const signIn = async (page: Page) => {
  const button = page.getByRole("button", { name: "Entrar", exact: true });
  await button.click();
  await expect(page.getByRole("heading", { name: "Entrar na conta" })).toBeVisible();
  await button.click();
};

test.describe("shopping", () => {
  // The intro does not play for people who prefer less motion.
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("search, buy, track, and the stock goes down", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("searchbox").fill("legging vinho m");
    await page.getByRole("searchbox").press("Enter");
    await expect(page).toHaveURL(/\/explorar\?q=/);
    await page
      .getByRole("main")
      .getByRole("link", { name: /Legging Sustenta/ })
      .click();
    await expect(page).toHaveURL("/produto/legging-sustenta");

    await page.getByRole("button", { name: "M", exact: true }).click();
    await page.getByRole("button", { name: "Aumentar" }).click();
    await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
    const cart = page.getByRole("dialog", { name: "Carrinho" });
    await expect(cart).toContainText("299,80");

    await cart.getByRole("link", { name: "Finalizar compra" }).click();
    await signIn(page);
    await page.getByRole("button", { name: "Confirmar pedido" }).click();
    await expect(page.getByRole("heading", { name: "Pedido 1007 confirmado." })).toBeVisible();

    await page.getByRole("main").getByRole("link", { name: "Acompanhar pedido" }).click();
    await expect(page.getByRole("heading", { name: "Pedido 1007" })).toBeVisible();

    await page.goto("/admin/produtos");
    await page
      .getByRole("listitem")
      .filter({ hasText: "Legging Sustenta" })
      .getByText("Estoque por cor e tamanho")
      .click();
    await expect(page.getByLabel("Estoque de Legging Sustenta, Vinho, M")).toHaveValue("12");
  });

  test("a product that sells out during checkout blocks the order", async ({ page, context }) => {
    await page.goto("/produto/legging-sustenta");
    await page.getByRole("button", { name: "M", exact: true }).click();
    await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
    await page.getByRole("link", { name: "Finalizar compra" }).click();
    await signIn(page);
    await expect(page.getByRole("heading", { name: "Finalizar compra" })).toBeVisible();

    const admin = await context.newPage();
    await admin.goto("/admin/produtos");
    await admin.getByRole("switch", { name: /Legging Sustenta/ }).click();

    await page.getByRole("button", { name: "Confirmar pedido" }).click();
    await expect(page.getByRole("alert").filter({ hasText: "estoque" })).toContainText("esgotado");
  });

  test("a guest buys without an account and tracks the order", async ({ page }) => {
    await page.goto("/produto/legging-sustenta");
    await page.getByRole("button", { name: "M", exact: true }).click();
    await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
    await page.getByRole("link", { name: "Finalizar compra" }).click();
    await page.getByLabel("Nome completo").fill("Visita Teste");
    await page.getByLabel(/^E-mail/).fill("Visita@example.com");
    await page.getByLabel("CEP").fill("00000-009");
    await page.getByLabel("Rua, número e complemento").fill("Rua do Teste, 9");
    await page.getByLabel("Cidade").fill("Recife");
    await page.getByLabel("Estado (sigla)").fill("PE");
    await page.getByLabel("CPF").fill("000.000.000-00");
    await page.getByRole("button", { name: "Confirmar pedido" }).click();
    await expect(page.getByRole("heading", { name: "Pedido 1007 confirmado." })).toBeVisible();

    await page.getByRole("main").getByRole("link", { name: "Acompanhar pedido" }).click();
    await page.getByLabel("Número do pedido").fill("1007");
    await page.getByLabel("E-mail").fill("outra@example.com");
    await page.getByRole("button", { name: "Buscar pedido" }).click();
    await expect(page.getByText("Nenhum pedido com esse número e e-mail.")).toBeVisible();
    await page.getByLabel("E-mail").fill("visita@example.com");
    await page.getByRole("button", { name: "Buscar pedido" }).click();
    await expect(page.getByRole("heading", { name: "Pedido 1007" })).toBeVisible();
  });

  test("a new customer signs up, buys, and finds the data in the profile", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Entrar ou criar conta" }).click();
    await page.getByRole("button", { name: "Criar conta" }).first().click();
    await page.getByLabel("Nome completo").fill("Pessoa Teste");
    await page.getByLabel("E-mail").fill("pessoa@example.com");
    await page.getByLabel(/^Senha/).fill("senha-de-teste");
    await page.getByRole("button", { name: "Criar conta" }).last().click();
    await expect(page.getByText("Olá, Pessoa.")).toBeVisible();
    await page.getByRole("link", { name: "Meus pedidos" }).last().click();
    await expect(page.getByText("Você ainda não fez nenhum pedido.")).toBeVisible();

    await page.goto("/produto/legging-sustenta");
    await page.getByRole("button", { name: "M", exact: true }).click();
    await page.getByRole("button", { name: "Adicionar ao carrinho" }).click();
    await page.getByRole("link", { name: "Finalizar compra" }).click();
    await page.getByLabel("CEP").fill("00000-009");
    await page.getByLabel("Rua, número e complemento").fill("Rua do Teste, 9");
    await page.getByLabel("Cidade").fill("Recife");
    await page.getByLabel("Estado (sigla)").fill("pe");
    await page.getByLabel("CPF").fill("000.000.000-00");
    await page.getByRole("button", { name: "Confirmar pedido" }).click();
    await expect(page.getByRole("heading", { name: "Pedido 1007 confirmado." })).toBeVisible();

    await page.goto("/conta/enderecos");
    await expect(page.getByText("Rua do Teste, 9")).toBeVisible();
    await page.getByRole("button", { name: "Sair" }).click();
    await expect(page.getByRole("heading", { name: "Sua conta" })).toBeVisible();
  });

  test("the admin adds a product and it shows up in the store", async ({ page }) => {
    await page.goto("/admin/produtos");
    await page.getByRole("button", { name: "Adicionar produto" }).click();
    await page.getByLabel("Nome").fill("Regata Teste");
    await page.getByLabel("Linha").fill("Dry Fit");
    await page.getByLabel("Preço (R$)").fill("59.90");
    await page.getByLabel("Descrição").fill("Peça criada no teste.");
    await page.getByLabel("P", { exact: true }).fill("4");
    await page.getByRole("button", { name: "Colocar no ar" }).click();

    await page.goto("/explorar?q=regata+teste+p");
    await expect(page.getByRole("main").getByRole("link", { name: /Regata Teste/ })).toContainText(
      "59,90",
    );
  });
});

test("the intro plays once and hands the logo over to the header", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("img", { name: "JuBri" })).toBeVisible();
  await expect(page.locator(".intro")).toBeHidden({ timeout: 8000 });
  await expect(page.getByRole("link", { name: "JuBri, página inicial" })).toBeVisible();

  await page.reload();
  await expect(page.locator(".intro")).toBeHidden({ timeout: 1000 });
});
