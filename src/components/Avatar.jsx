const initials = (name) =>
  name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

export default function Avatar({ name, big = false }) {
  return <span className={big ? 'avatar avatar--big' : 'avatar'}>{initials(name)}</span>;
}
