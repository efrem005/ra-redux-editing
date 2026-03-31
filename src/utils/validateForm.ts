export function validateForm(name: string, price: string): { name?: string; price?: string } {
  const errors: { name?: string; price?: string } = {};

  // Валидация названия: обязательное поле, минимум 2 символа
  if (!name || name.trim().length === 0) {
    errors.name = 'Название услуги обязательно';
  } else if (name.trim().length < 2) {
    errors.name = 'Название должно содержать минимум 2 символа';
  }

  // Валидация цены: обязательное поле, число больше 0
  if (!price || price.trim().length === 0) {
    errors.price = 'Цена обязательна';
  } else {
    const priceNum = Number(price);
    if (isNaN(priceNum)) {
      errors.price = 'Цена должна быть числом';
    } else if (priceNum <= 0) {
      errors.price = 'Цена должна быть больше 0';
    }
  }

  return errors;
}
