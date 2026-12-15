export const calculateTotal = (items) => {
  if (!Array.isArray(items)) {
    throw new Error("Items must be an array");
  }

  return items.reduce((total, item) => {
    if (typeof item.price !== "number" || item.price < 0) {
      throw new Error("Invalid price");
    }
    return total + item.price * (item.quantity || 1);
  }, 0);
};

export const applyDiscount = (total, discountPercent) => {
  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error("Discount must be between 0 and 100");
  }
  return total * (1 - discountPercent / 100);
};

// formatCurrency: форматирует число как денежную сумму
// amount — число, currency — код валюты ('USD', 'EUR', 'GBP')
export const formatCurrency = (amount, currency = "USD") => {
  // Проверка: amount должен быть числом
  if (typeof amount !== "number" || isNaN(amount)) {
    throw new Error("Amount must be a valid number");
  }

  // Словарь символов валют
  const symbols = {
    USD: "$",
    EUR: "€",
    GBP: "£",
  };

  const symbol = symbols[currency] || currency; // если валюта неизвестна — показываем код

  // toLocaleString автоматически добавляет разделители тысяч и 2 знака после запятой
  // en-US даёт формат 1,234.50
  const formatted = Math.abs(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  // Отрицательные числа: -$100.00 (символ перед числом)
  return amount < 0 ? `-${symbol}${formatted}` : `${symbol}${formatted}`;
};
