import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

const captures: Array<[string, string]> = [
  ['', 'inicio.png'], ['dashboard', 'dashboard.png'], ['campana', 'campana.png'],
  ['vendedores', 'vendedores.png'], ['series', 'series.png'], ['ventas', 'ventas.png'],
  ['devoluciones', 'devoluciones.png'], ['portal-vendedor', 'portal.png'],
  ['operaciones', 'historial.png'], ['tutorial', 'tutorial.png'],
  ['tutorial/reactividad-signals', 'signals.png'], ['tutorial/formularios-validacion', 'formularios.png'],
  ['tutorial/componentes-reutilizables', 'componentes.png']
];

test.skip(!process.env['CAPTURE_SCREENSHOTS'], 'Solo se ejecuta mediante npm run screenshots');

test('genera capturas reales de las rutas principales', async ({ page }) => {
  const directory = join(process.cwd(), 'docs', 'screenshots');
  await mkdir(directory, { recursive: true });
  for (const [route, file] of captures) {
    await page.goto(`./#/${route}`);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.screenshot({ path: join(directory, file), fullPage: true });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./#/dashboard');
  await page.screenshot({ path: join(directory, 'mobile-dashboard.png'), fullPage: true });
});
