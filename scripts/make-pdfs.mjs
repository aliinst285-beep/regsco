// Builds simple PDF summary sheets from lib/data.js at build time (public/downloads/*.pdf).
import fs from 'node:fs';
import PDFDocument from 'pdfkit';
const src = fs.readFileSync(new URL('../lib/data.js', import.meta.url), 'utf8').replace(/export const (\w+)=/g, 'D.$1=');
const D = {}; new Function('D', src)(D);
const slug = c => c.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const out = new URL('../public/downloads/', import.meta.url);
fs.mkdirSync(out, { recursive: true });
const TEAL = '#12a0a8', DARK = '#0b3a45', ORG = '#f7941d';
const NOTE = 'Summary sheet generated from the REGSCO website content. For full technical tables, dimensions and current prices please send an inquiry.';
function make(name, title, subtitle, fill) {
  const doc = new PDFDocument({ size: 'A4', margin: 50, info: { Title: title } });
  doc.pipe(fs.createWriteStream(new URL(name, out)));
  doc.rect(0, 0, 595, 110).fill(DARK);
  doc.fillColor('#fff').fontSize(28).font('Helvetica-Bold').text('REGSCO', 50, 36);
  doc.fontSize(10).font('Helvetica-Oblique').fillColor('#cfe3e8').text('All Supplies - One Place', 50, 72);
  doc.fillColor(DARK).font('Helvetica-Bold').fontSize(22).text(title, 50, 140);
  doc.fillColor(TEAL).font('Helvetica').fontSize(12).text(subtitle, 50, doc.y + 4);
  doc.moveDown(1.2); doc.fillColor('#222').fontSize(11);
  fill(doc);
  doc.moveDown(2).fillColor('#666').fontSize(9).font('Helvetica-Oblique').text(NOTE, 50);
  doc.moveDown(0.8).font('Helvetica').fillColor(DARK).fontSize(10).text('Head office: 15 Bustan Al-Dekka St., Al-Imad 1 Tower, Downtown, Cairo, Egypt\nFactory: 10th of Ramadan City, Sharqia, Egypt\nTel: (+2) 25 90 47 24  |  0101 388 4287  |  info@regsco.com');
  doc.end();
}
const prod = (doc, [code, name, desc]) => {
  doc.font('Helvetica-Bold').fillColor(DARK).fontSize(12).text(name);
  doc.font('Helvetica').fillColor(TEAL).fontSize(10).text('Code: ' + code);
  doc.fillColor('#222').fontSize(11).text(desc, { width: 495 }).moveDown(0.9);
};
const P = D.products;
P.forEach(p => make(slug(p[0]) + '.pdf', p[1], 'Product code: ' + p[0], doc => { doc.text(p[2], { width: 495 }); doc.moveDown().text('To order, quote the product code in your inquiry. We reply with price, stock and technical data.'); }));
make('vol-01-earthing-lightning.pdf', 'Vol. 01 - Earthing & Lightning Protection', 'Summary of products', doc => { P.slice(3).forEach(p => prod(doc, p)); doc.font('Helvetica-Bold').fillColor(DARK).text('Categories'); doc.font('Helvetica').fillColor('#222').text(D.categories.slice(1, 4).join(', ')); });
make('vol-02-hv-mv-fittings.pdf', 'Vol. 02 - HV/MV Fittings & Clamps', 'Summary of products, 66 - 500 kV', doc => { P.slice(0, 3).forEach(p => prod(doc, p)); });
make('company-profile.pdf', 'Company profile', 'Since 1998 - EETC approved supplier (as stated on the website)', doc => {
  doc.font('Helvetica-Bold').fillColor(DARK).text('What we supply').font('Helvetica').fillColor('#222');
  D.supply.forEach(([t, d]) => doc.text('- ' + t + ': ' + d, { width: 495 })); doc.moveDown();
  doc.font('Helvetica-Bold').fillColor(DARK).text('Why REGSCO').font('Helvetica').fillColor('#222');
  D.why.forEach(([t, d]) => doc.text('- ' + t + ': ' + d, { width: 495 })); doc.moveDown();
  doc.font('Helvetica-Bold').fillColor(DARK).text('Selected projects').font('Helvetica').fillColor('#222');
  D.projects.forEach(([t, c]) => doc.text('- ' + t + ' (' + c + ')')); doc.moveDown();
  doc.font('Helvetica-Bold').fillColor(DARK).text('Clients').font('Helvetica').fillColor('#222').text(D.clients.join(', '));
});
console.log('PDFs written');
