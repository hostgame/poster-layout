const { renderPoster } = require('./renderer');
const { compileTemplate } = require('./templateEngine');

async function generatePoster(options) {
  const html = await compileTemplate(options);
  console.log(html);

  return renderPoster(html, options);
}

module.exports = {
  generatePoster
};
