import EnquiryForm from "@/components/EnquiryForm";
import StartingPoint from "@/components/StartingPoint";
import { contact, pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Contact BIPE",
  "Ask BIPE about entry requirements, fees and start dates, or consultancy for your organisation.",
  "/contact-us/",
);

export default function Page() {
  return (
    <>
      <section className="wrap section enquire" id="enquire">
        <div>
          <h1>Contact us</h1>
          <p className="lead">Ask about entry requirements, fees and start dates, or consultancy for your organisation.</p>
          <address>
            <a href={contact.phoneLink}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <span>{contact.address.map((l) => <span key={l}>{l}</span>)}</span>
          </address>
        </div>
        <EnquiryForm />
      </section>
      <section className="navy">
        <div className="wrap section">
          <h2>Find your starting point</h2>
          <StartingPoint />
        </div>
      </section>
    </>
  );
}
