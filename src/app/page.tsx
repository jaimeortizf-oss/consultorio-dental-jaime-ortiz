import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { AboutDoctor } from "@/components/AboutDoctor";
import { Services } from "@/components/Services";
import { CtaBanner } from "@/components/CtaBanner";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Testimonials } from "@/components/Testimonials";
import { AppointmentForm } from "@/components/AppointmentForm";
import { Location } from "@/components/Location";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <AboutDoctor />
        <Services />
        <CtaBanner />
        <WhyChooseUs />
        <Testimonials />
        <AppointmentForm />
        <Location />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
