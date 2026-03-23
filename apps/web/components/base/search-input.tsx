type Props = {
  placeholder?: string;
};

export function SearchInput({ placeholder = 'Buscar por palabra clave...' }: Props) {
  return (
    <input
      className="input-field"
      placeholder={placeholder}
      type="search"
    />
  );
}
