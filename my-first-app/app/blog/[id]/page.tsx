interface PageProps {
  params: { id: string };
}

export default function BlogPostPage({ params }: PageProps) {
  const { id } = params;
  return (
    <div className="min-h-screen flex items-start justify-center p-8">
      <div className="max-w-3xl w-full">
        <h1 className="text-3xl font-bold mb-4">Maqola #{id}</h1>
        <p className="text-gray-700">
          Bu {id} raqamli maqola sahifasi uchun namuna kontent.
        </p>
      </div>
    </div>
  );
}
