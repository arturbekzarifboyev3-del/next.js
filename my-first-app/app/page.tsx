import Counter from "./components/Counter"; // Client Component ni import qilish

// Ota Server Component bo'lsa ham, bola Client Component bo'lishi mumkin
export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-8">
      <h1 className="text-3xl font-bold">Sanoq Ilovasi</h1>
      <Counter /> {/* Client Component bu yerda ishlaydi */}
    </div>
  );
}
