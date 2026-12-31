import Link from "next/link";

export default function ArNextStep({ title, text }: { title: string; text: string }) {
  return (
    <section className="navy">
      <div className="wrap section next-step">
        <div><h2>{title}</h2><p className="lead">{text}</p></div>
        <Link href="/ar/contact/" className="button gold">تواصل مع BIPE</Link>
      </div>
    </section>
  );
}
