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

test('katalog BMC menampilkan lima produk satuan dengan harga terbaru',async({page})=>{
 await page.goto('/');
 await expect(page.locator('.cinematic-hero')).toBeVisible();
 await expect(page.locator('.premium-grid').first().locator('.premium-card')).toHaveCount(5);
 await expect(page.getByRole('heading',{name:'Business Plan Master Pack'})).toBeVisible();
 await expect(page.getByRole('heading',{name:'Winning Essay Blueprint'})).toBeVisible();
 for(const [name,price] of [['Problem Card','Rp7.000'],['Business Model Canvas Template','Rp29.900'],['Keuangan Bisnis Otomatis','Rp22.500'],['Pitch Deck Competition','Rp35.000'],['Persiapan Q&A Juri','Rp6.000']]){
  const card=page.locator('.premium-card').filter({has:page.getByRole('heading',{name,exact:true})});
  await expect(card.getByText(price,{exact:true})).toBeVisible();
  await card.getByRole('button',{name:'Lihat detail '+name,exact:true}).click();
  await expect(page.getByRole('heading',{name,exact:true})).toBeVisible();
  await expect(page.locator('.blurred-preview-grid .product-preview')).toHaveCount(3);
  await expect(page.getByText('RENCANA ISI TEMPLATE')).toBeVisible();
  await expect(page.getByRole('button',{name:'Pesan via WhatsApp'})).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading',{name,exact:true})).toBeVisible();
  await page.getByRole('button',{name:'Kembali ke template'}).click();
 }
});

test('layout mobile tidak melampaui viewport',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/');
 await expect(page.getByRole('heading',{name:/Dari rasa ingin tahu/})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 await expect(page.getByRole('heading',{name:'Business Model Canvas Template'})).toBeVisible();
});

