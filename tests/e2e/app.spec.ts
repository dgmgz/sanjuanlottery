import { expect, test } from '@playwright/test';

const routes: Array<[string, RegExp]> = [
  ['', /Desarrollo de un sistema de gestión de lotería/],
  ['dashboard', /Panel de campaña/],
  ['campana', /Gestión de campaña/],
  ['vendedores', /Gestión de vendedores/],
  ['series', /Series y décimos/],
  ['ventas', /Registro de ventas simuladas/],
  ['devoluciones', /Devoluciones y reasignaciones/],
  ['portal-vendedor', /Portal del vendedor/],
  ['operaciones', /Historial de operaciones/],
  ['tutorial', /Tutorial práctico de Angular/],
  ['tutorial/reactividad-signals', /Reactividad y Angular Signals/]
];

for (const [route, heading] of routes) {
  test(`carga la ruta #/${route}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto(`./#/${route}`);
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    await expect(page.getByText('Proyecto académico. Datos simulados.')).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test('crea y filtra un vendedor ficticio', async ({ page }) => {
  await page.goto('./#/vendedores');
  await page.getByLabel('Nombre visible').first().fill('Vendedor E2E ficticio');
  await page.getByRole('button', { name: 'Crear vendedor' }).click();
  await expect(page.getByRole('status')).toContainText('Vendedor E2E ficticio creado correctamente.');
  await page.getByLabel('Buscar por nombre').fill('Vendedor E2E');
  await expect(page.getByRole('cell', { name: /Vendedor E2E ficticio/ })).toBeVisible();
});

test('el tutorial conserva el progreso en LocalStorage', async ({ page }) => {
  await page.goto('./#/tutorial/reactividad-signals');
  const button = page.getByRole('button', { name: /Marcar como completada/ });
  await button.click();
  await page.reload();
  await expect(page.getByRole('button', { name: /Marcar como pendiente/ })).toBeVisible();
});

test('no hay desbordamiento horizontal en móvil', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./#/dashboard');
  const sizes = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
  expect(sizes.scroll).toBeLessThanOrEqual(sizes.client + 1);
  await expect(page.getByRole('button', { name: /Menú/ })).toBeVisible();
});
