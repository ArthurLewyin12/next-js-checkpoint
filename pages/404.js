import Link from "next/link";

// Next.js shows this page when the URL doesn't match any file of the pages folder
export default function NotFound() {
  return (
    <>
      <h1 className="page-title">Page not found</h1>
      <p className="lead">
        This page doesn&apos;t exist. <Link href="/">Go back home</Link>
      </p>
    </>
  );
}
