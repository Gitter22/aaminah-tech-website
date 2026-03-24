import HomePage from "@/components/home-page";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Aaminah Tech",
  description:
    "A technology company building free software for the Muslim community and custom digital solutions for businesses and institutions.",
  email: "salam@aaminahtech.com",
  telephone: "+1-555-123-4567",
  areaServed: "Worldwide",
  knowsAbout: [
    "Mosque administration software",
    "Madresa management software",
    "Charity platform development",
    "ERP and CRM development",
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <HomePage />
    </>
  );
}
