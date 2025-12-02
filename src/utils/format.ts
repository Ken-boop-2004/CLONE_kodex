export const capitalize = (value: string) => {
  if (!value) {
    return '';
  }
  return value.charAt(0).toUpperCase() + value.slice(1);
};

export const formatId = (id: number | string) => {
  const value = typeof id === 'number' ? id : Number(id);
  if (Number.isNaN(value)) {
    return '#000';
  }
  return `#${value.toString().padStart(3, '0')}`;
};

