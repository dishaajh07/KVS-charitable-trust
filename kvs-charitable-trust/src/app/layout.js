import "./globals.css";
import { Outfit } from 'next/font/google';
import Script from "next/script";
import SpeculationRules from "./SpeculationRules";
import LoaderContainer from "./LoaderContainer";

const outfit = Outfit({
  subsets: ['latin'],
  weights: ['400', '600', '700'],
  display: 'swap',
});


export const metadata = {
    title: {
    default: "KVS Charitable Trust",
    template: "%s | KVS Charitable Trust",
  },
  description: "Our vision is to create a better society with easy access to the necessities of every human. We help people break the cycle of poverty by building vital education and healthcare systems in remote areas.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
        <head>
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NGO",
              "name": "KVS Charitable Trust",
              "url": "https://www.kvscharitabletrust.org",
              "logo": "https://www.kvscharitabletrust.org/logo.png",
              "sameAs": [
                "https://www.facebook.com/kvscharitabletrust",
                "https://www.instagram.com/kvscharitabletrust"
              ],
              "foundingDate": "2009",
              "founders": [
                {
                  "@type": "Person",
                  "name": "Your Founder Name"
                }
              ],
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Main Street",
                "addressLocality": "Bangalore",
                "addressRegion": "KA",
                "postalCode": "560001",
                "addressCountry": "IN"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-9876543210",
                "contactType": "Customer Service",
                "areaServed": "IN",
                "availableLanguage": ["English", "Hindi", "Kannada"]
              }
            }),
          }}
        />
      </head>
      <body className={outfit.className}>
        <LoaderContainer>{children}</LoaderContainer>
        {/* <SpeculationRules /> */}
      </body>
    </html>
  );
}
