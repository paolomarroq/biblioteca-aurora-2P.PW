import { validate as uuidValidate, version as uuidVersion } from 'uuid';

export function isValidUUIDv4(id) {
  return uuidValidate(id) && uuidVersion(id) === 4;
}

export function validateNewBook(body, existingBooks) {
  const errors = [];
  const nowYear = new Date().getFullYear();

  const title = typeof body.title === 'string' ? body.title.trim() : '';
  const author = typeof body.author === 'string' ? body.author.trim() : '';
  const year = body.year;

  if (!title) errors.push('title es requerido');
  if (!author) errors.push('author es requerido');

  if (year !== undefined) {
    if (typeof year !== 'number' || Number.isNaN(year)) {
      errors.push('year debe ser número');
    } else {
      if (year < 1400) errors.push('year debe ser >= 1400');
      if (year > nowYear) errors.push(`year debe ser <= ${nowYear}`);
    }
  }

  if (!errors.length) {
    const same = existingBooks.find(
      b => b.title.toLowerCase() === title.toLowerCase() && (year ?? b.year) === b.year
    );
    if (same) {
      errors.push('Ya existe un libro con ese título y año');
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    title,
    author,
    year
  };
}
