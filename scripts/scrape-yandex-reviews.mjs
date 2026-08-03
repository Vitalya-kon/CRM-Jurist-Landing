import { chromium } from 'playwright'
import fs from 'fs/promises'

const ORG_REVIEWS_URL = 'https://yandex.ru/maps/org/laviti/219698325861/reviews/'

async function collectReviews() {
  console.log('🚀 Запуск улучшенного парсинга...')
  
  const browser = await chromium.launch({
    headless: false, // Можно поставить true, когда убедитесь, что всё работает
    args: ['--disable-blink-features=AutomationControlled']
  })
  
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
  })
  
  const page = await context.newPage()
  const allReviews = new Map() // Используем Map для защиты от дублей и потери данных при скролле

  try {
    await page.goto(ORG_REVIEWS_URL, { waitUntil: 'networkidle', timeout: 60000 })
    await page.waitForSelector('.business-review-view', { timeout: 15000 })

    console.log('📜 Начинаем сбор данных в процессе скролла...')
    
    // Цикл скролла и сбора
    for (let i = 0; i < 40; i++) {
      // 1. Раскрываем все кнопки "Читать полностью" и "Ответы организации"
      await page.evaluate(() => {
        const buttons = document.querySelectorAll([
          '.spoiler-view__expand',
          '.business-review-view__expand',
          '.business-review-view__comment-expand',
          '.business-review-view__official-answer-expand'
        ].join(','));
        buttons.forEach(btn => btn.click());
      });

      // Небольшая пауза, чтобы текст успел развернуться
      await page.waitForTimeout(500);

      // 2. Извлекаем данные из текущего состояния DOM
      const visibleReviews = await page.evaluate(() => {
        const nodes = document.querySelectorAll('.business-review-view');
        
        return Array.from(nodes).map(el => {
          // Имя автора
          const author = el.querySelector('[itemprop="name"]')?.innerText?.trim() || 'Аноним';
          
          // Дата
          const date = el.querySelector('.business-review-view__date span')?.innerText || '';

          // Текст отзыва (несколько вариантов селекторов для надежности)
          const textNode = el.querySelector('.spoiler-view__text-container') || 
                           el.querySelector('[itemprop="reviewBody"]') || 
                           el.querySelector('.business-review-view__body');
          const text = textNode ? textNode.innerText.trim() : '';

          // Рейтинг
          const ratingMeta = el.querySelector('meta[itemprop="ratingValue"]');
          const rating = ratingMeta ? parseInt(ratingMeta.getAttribute('content')) : 0;

          // Фото автора (Аватар)
          const photoMeta = el.querySelector('meta[itemprop="image"]');
          let authorPhoto = photoMeta ? photoMeta.getAttribute('content') : "";
          if (!authorPhoto) {
            const iconDiv = el.querySelector('.user-icon-view__icon');
            const style = iconDiv ? iconDiv.getAttribute('style') : '';
            const urlMatch = style ? style.match(/url\(["']?([^"']+)["']?\)/) : null;
            if (urlMatch) authorPhoto = urlMatch[1].replace(/&quot;/g, '"');
          }

          // Ответ владельца
          const replyNode = el.querySelector('.business-review-view__official-answer-text') || 
                            el.querySelector('.business-review-view__comment-text');
          const ownerReply = replyNode ? replyNode.innerText.trim() : '';

          return {
            author,
            authorUrl: el.querySelector('.business-review-view__user-icon')?.href || el.querySelector('.business-review-view__link')?.href || "",
            authorPhoto,
            rating,
            date,
            text,
            ownerReply
          };
        });
      });

      // 3. Сохраняем во внешнюю Map (ключ — автор + дата, чтобы не дублировать)
      visibleReviews.forEach(r => {
        if (r.text || r.author !== 'Аноним') {
          const id = `ya-${r.author}-${r.date}`.replace(/\s+/g, '_');
          allReviews.set(id, { id, ...r, photos: [] });
        }
      });

      console.log(`--- Шаг ${i + 1}: Найдено ${allReviews.size} уникальных отзывов`);

      // 4. Скроллим вниз
      await page.evaluate(() => {
        const container = document.querySelector('.scroll__container') || window;
        container.scrollBy(0, 1200);
      });

      await page.waitForTimeout(1000); // Ждем подгрузки новых отзывов
      
      // Если собрали достаточно или отзывы закончились (нужно адаптировать под ваше кол-во)
      if (allReviews.size >= 100) break; 
    }

    const finalData = Array.from(allReviews.values());
    
    console.log(`✅ Итого спарсено: ${finalData.length}`);

    // Сохранение
    await fs.mkdir('public', { recursive: true });
    await fs.writeFile('public/reviews.json', JSON.stringify({
      updatedAt: new Date().toISOString(),
      total: finalData.length,
      reviews: finalData
    }, null, 2));

    console.log('📁 Файл public/reviews.json обновлен.');

  } catch (err) {
    console.error('❌ Критическая ошибка:', err);
  } finally {
    await browser.close();
  }
}

collectReviews();