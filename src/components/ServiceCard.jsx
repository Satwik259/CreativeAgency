export default function ServiceCard({ img, title, desc }) {
  return (
    <div className="text-center">
      <img src={img} className="mb-3" />
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}
