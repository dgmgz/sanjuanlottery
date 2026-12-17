import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const routes = ['', 'dashboard', 'campana', 'vendedores', 'series', 'ventas', 'devoluciones', 'portal-vendedor', 'operaciones', 'tutorial', 'tutorial/reactividad-signals'];

for (const route of routes) {
  test(`WCAG 2.2 A/AA sin infracciones en #/${route}`, async ({ page }) => {
    await page.goto(`./#/${route}`);
    await page.getByRole('heading', { level: 1 }).waitFor();
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(result.violations, JSON.stringify(result.violations, null, 2)).toEqual([]);
  });
}
