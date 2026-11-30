import { expect, test } from '@playwright/test';

test('shows that the backend is connected through the dev proxy', async ({
  page,
}) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'TradeFlow' })).toBeVisible();

  const status = page.getByRole('status');
  await expect(status).toContainText('Backend connected');
  await expect(status).toContainText('tradeflow-api v0.1.0');
});
