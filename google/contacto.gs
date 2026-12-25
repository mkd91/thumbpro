// CONTACTOS DE THUMBPRO.ES
// Cada formulario se apunta en esta hoja y te llega por email, con las imágenes adjuntas y un botón para responder.

const AVISAR_A = 'contactkubafx@gmail.com';

const HOJA = 'Contactos';
const COLUMNAS = ['Fecha', 'Estado', 'Tipo', 'Nombre', 'Email', 'Canal', 'Qué necesita', 'Mensaje', 'Imágenes', 'Días', 'Momento', 'Idioma', 'Página'];
const ANCHOS = [130, 110, 130, 160, 220, 240, 200, 420, 110, 200, 200, 70, 180];
const ESTADOS = ['Nuevo', 'Respondido', 'Cliente', 'Descartado'];

// Ejecútala una sola vez: prepara la hoja y te manda un email de prueba
function preparar() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty('libro', libro.getId());

  const primera = libro.getSheets()[0];
  const hoja = libro.getSheetByName(HOJA) || (primera.getLastRow() ? libro.insertSheet(HOJA, 0) : primera.setName(HOJA));
  const filas = hoja.getMaxRows() - 1;
  hoja.getRange(1, 1, 1, COLUMNAS.length).setValues([COLUMNAS]).setFontWeight('bold').setBackground('#ffe7d6');
  hoja.setFrozenRows(1);
  ANCHOS.forEach((ancho, i) => hoja.setColumnWidth(i + 1, ancho));
  hoja.getRange(2, 1, filas, 1).setNumberFormat('dd/mm/yyyy hh:mm');
  hoja.getRange(2, 1, filas, COLUMNAS.length).setVerticalAlignment('top').setWrap(true);
  hoja.getRange(2, 2, filas, 1).setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(ESTADOS, true).build());

  MailApp.sendEmail({ to: AVISAR_A, name: 'Web ThumbPro+', subject: 'La hoja de contactos está lista', body: 'Los formularios de la web se guardarán aquí:\n' + libro.getUrl() });
}

// Aquí llegan los formularios de la web
function doPost(e) {
  const errores = [];
  // Si falla el email o la hoja, el contacto queda guardado en el otro sitio
  const intentar = (nombre, accion) => {
    try {
      accion();
    } catch (error) {
      errores.push(nombre + ': ' + error.message);
    }
  };

  const datos = JSON.parse(e.postData.contents);
  intentar('hoja', () => apuntar(datos));
  intentar('email', () => avisar(datos));
  if (errores.length) console.error(errores.join(' | '));
  return responder({ ok: errores.length < 2, error: errores.join(' | ') });
}

// Si abres la dirección del script en el navegador, te dice que funciona
function doGet() {
  return ContentService.createTextOutput('Todo bien: los formularios de thumbpro.es llegan a tu hoja.');
}

function responder(resultado) {
  return ContentService.createTextOutput(JSON.stringify(resultado)).setMimeType(ContentService.MimeType.JSON);
}

function apuntar(d) {
  const libro = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('libro'));
  const imagenes = d.imagenes.length ? d.imagenes.length + ' en el email' : '';
  const fila = [d.tipo, d.nombre, d.email, d.canal, d.pedido, d.mensaje, imagenes, d.dias, d.momento, d.idioma, d.pagina];
  libro.getSheetByName(HOJA).appendRow([new Date(), ESTADOS[0]].concat(fila.map(comoTexto)));
}

// Con un apóstrofo delante, la hoja no toma por fórmula lo que empieza por = + - @
function comoTexto(valor) {
  return /^[=+\-@]/.test(valor) ? "'" + valor : valor;
}

function avisar(d) {
  const datos = [
    ['Nombre', d.nombre],
    ['Email', d.email],
    ['Canal', d.canal],
    ['Qué necesita', d.pedido],
    ['Días', d.dias],
    ['Momento', d.momento],
    ['Idioma', d.idioma],
    ['Página', d.pagina],
  ].filter((par) => par[1]);

  // El «Responder» de Gmail te escribiría a ti mismo, porque este email sale de tu cuenta. Por eso lleva su propio botón
  const asunto = { en: 'Your message to ThumbPro+', pl: 'Twoja wiadomość do ThumbPro+' }[d.idioma] || 'Tu mensaje a ThumbPro+';
  const responderA = 'mailto:' + encodeURIComponent(d.email).replace('%40', '@') + '?subject=' + encodeURIComponent(asunto);

  MailApp.sendEmail({
    to: AVISAR_A,
    replyTo: d.email,
    name: 'Web ThumbPro+',
    subject: d.tipo + ': ' + d.nombre,
    body: (d.mensaje ? d.mensaje + '\n\n---\n' : '') + datos.map((par) => par[0] + ': ' + par[1]).join('\n'),
    htmlBody:
      '<div style="font:16px/1.5 Arial,sans-serif;color:#18120e;max-width:600px">' +
      (d.mensaje ? '<p style="margin:0 0 20px">' + escapar(d.mensaje) + '</p>' : '') +
      '<table style="font-size:15px;border-collapse:collapse">' +
      datos.map((par) => '<tr><td style="padding:4px 18px 4px 0;color:#7a7069">' + par[0] + '</td><td style="padding:4px 0">' + escapar(par[1]) + '</td></tr>').join('') +
      '</table>' +
      '<p style="margin:24px 0"><a href="' + responderA + '" style="display:inline-block;padding:12px 22px;border-radius:12px;background:#f95d1a;color:#ffffff;font-weight:bold;text-decoration:none">Responder a ' + escapar(d.nombre) + '</a></p>' +
      '</div>',
    attachments: d.imagenes.map((imagen, i) => Utilities.newBlob(Utilities.base64Decode(imagen), 'image/jpeg', 'imagen-' + (i + 1) + '.jpg')),
  });
}

// Lo que escribe la gente se enseña como texto, nunca como código
function escapar(texto) {
  return texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/\n/g, '<br>');
}
