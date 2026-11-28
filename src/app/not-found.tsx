import Link from "next/link";

export default function NotFound() {
  return (
    <div className="empty-page">
      <p className="eyebrow">404 ERROR</p>

      <h1>PAGE NOT FOUND</h1>

      <p>
        The workout or page youre looking for doesnt exist.
      </p>

      <Link href="/" className="btn">
        BACK HOME
      </Link>
    </div>
  );
}