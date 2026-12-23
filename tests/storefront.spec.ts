import {test,expect} from '@playwright/test';

test('materi gratis terbuka tanpa login dan posisi baca tersimpan',async({page})=>{
 await page.goto('/');
 await expect(page.getByRole('heading',{name:/Dari rasa ingin tahu/})).toBeVisible();
 await expect(page.getByRole('button',{name:'Masuk'})).toHaveCount(0);
 await page.getByRole('button',{name:'Jelajahi BMC'}).click();
 await page.locator('.lesson-row').first().click();
 await expect(page).toHaveURL(/\/belajar\/BMC-1$/);
 await expect(page.getByTitle(/Materi Kenalan dengan Business Model Canvas/)).toBeVisible();
 await page.getByRole('button',{name:'Next'}).click();
 await expect(page.getByText('Slide 2 / 3')).toBeVisible();
 await page.reload();
 await expect(page.getByText('Slide 2 / 3')).toBeVisible();
});

test('tema editorial lama dan katalog premium tersedia',async({page})=>{
 await page.goto('/');
 await expect(page.locator('.cinematic-hero')).toBeVisible();
 await expect(page.getByRole('heading',{name:'Winning Essay Blueprint'})).toBeVisible();
 await expect(page.getByText('Rp39.000')).toBeVisible();
 await expect(page.getByRole('button',{name:/Beli template/})).toHaveCount(3);
});

test('layout mobile tidak melampaui viewport',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/');
 await expect(page.getByRole('heading',{name:/Dari rasa ingin tahu/})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await expect(page.getByRole('heading',{name:'Business Plan Master Pack'})).toBeVisible();
});
