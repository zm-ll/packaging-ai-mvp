export function PriceCard({
  title,
  price,
  items,
  highlight
}: {
  title: string;
  price: string;
  items: string[];
  highlight?: boolean;
}) {
  return (
    <article className="card price" style={highlight ? { borderColor: "#1f7a5b" } : undefined}>
      <h3>{title}</h3>
      <strong>{price}</strong>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}
