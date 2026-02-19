const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

async function renderPoster(html, options) {
  const outputPath = options.output || 'poster.png';
  const templateDir = path.join(process.cwd(), 'templates',options.template);
  const debugPath = path.join(templateDir, 'debug.html');

  fs.writeFileSync(debugPath, html, 'utf8');

  console.log('Debug HTML saved:', debugPath);

  const browser =
    await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox']
    });

  const page = await browser.newPage();
  await page.goto(`file://${debugPath}`, { waitUntil: 'networkidle0'});

  const size =
    await page.evaluate(() => {
      const body = document.body;
      const width = parseInt(body.dataset.width);
      const height = parseInt(body.dataset.height);

      return {
        width: width || 1080,
        height: height || 1920
      };
    });


  console.log('Viewport:', size.width, size.height);

  await page.setViewport({
    width: options.width || size.width,
    height: options.height || size.height,
    deviceScaleFactor: 2
  });

  await page.screenshot({
    path: outputPath,
    type: 'png'
  });

  await browser.close();

  console.log('Poster saved:', outputPath);

}


module.exports = {
  renderPoster
};
