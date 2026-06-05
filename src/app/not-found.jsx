import Link from "next/link";

const NotFound = () => {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-6xl font-bold">404</h1>
      <h2 className="text-2xl font-semibold">Page Not Found</h2>
      <p className="text-gray-500">
        The page you are looking for does not exist.
      </p>

      <Link
        href="/"
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        Go Home
      </Link>
    </div>
    );
};

export default NotFound;