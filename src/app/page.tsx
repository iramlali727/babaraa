export default function HomePage() {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to My Village</h2>
      <p className="mb-4">Our village is peaceful, green, and full of traditions.</p>
      <img 
        src="/village.jpg" 
        alt="Village" 
        className="mx-auto rounded-lg shadow-md"
      />
    </div>
  );
}
