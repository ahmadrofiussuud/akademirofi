import {test,expect} from '@playwright/test';

test('materi gratis terbuka tanpa login dan posisi baca tersimpan',async({page})=>{
 await page.goto('/');
 await expect(page.getByRole('heading',{name:/Belajar gratis/})).toBeVisible();
 await expect(page.getByRole('button',{name:'Masuk'})).toHaveCount(0);
 await page.getByRole('button',{name:'Buka materi'}).first().click();
 await expect(page).toHaveURL(/\/belajar\/BMC-1$/);
 await expect(page.getByTitle(/Materi Kenalan dengan Business Model Canvas/)).toBeVisible();
 await page.getByRole('button',{name:/Berikutnya/}).click();
 await expect(page.getByText('Halaman 2 dari 3')).toBeVisible();
 await page.reload();
 await expect(page.getByText('Halaman 2 dari 3')).toBeVisible();
});

test('filter materi dan katalog premium tersedia',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Essay',exact:true}).click();
 await expect(page.locator('.free-card')).toHaveCount(2);
 await expect(page.getByRole('heading',{name:'Winning Essay Blueprint'})).toBeVisible();
 await expect(page.getByText('Rp�39.000')).toBeVisible();
 await expect(page.getByRole('button',{name:/Beli template/})).toHaveCount(3);
});

test('layout mobile tidak melampaui viewport',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/');
 await expect(page.getByRole('button',{name:'Buka menu'})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await page.getByRole('button',{name:'Buka menu'}).click();
 await expect(page.getByRole('button',{name:'Template premium'})).toBeVisible();
});
