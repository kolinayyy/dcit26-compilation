export function formatDate(value) {
  if (!value) return 'Not available';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return 'Not available';
  }

  return date.toLocaleString();
}

export function getFullName(user) {
  return `${user.name.title} ${user.name.first} ${user.name.last}`;
}

export function capitalize(value) {
  if (!value) return 'Not available';

  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function getFullAddress(location) {
  const street = location.street
    ? `${location.street.number} ${location.street.name}`
    : '';

  return [
    street,
    location.city,
    location.state,
    location.country,
    location.postcode,
  ]
    .filter(Boolean)
    .join(', ');
}