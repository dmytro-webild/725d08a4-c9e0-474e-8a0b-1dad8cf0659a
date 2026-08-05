import AboutMediaOverlay from '@/components/sections/about/AboutMediaOverlay';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeaturesArrowCards from '@/components/sections/features/FeaturesArrowCards';
import FeaturesRevealCardsBento from '@/components/sections/features/FeaturesRevealCardsBento';
import HeroBrand from '@/components/sections/hero/HeroBrand';
import MetricsIconCards from '@/components/sections/metrics/MetricsIconCards';
import TestimonialTrustCard from '@/components/sections/testimonial/TestimonialTrustCard';
import { Globe, TrendingUp, Zap } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroBrand
      brand="Digital Vantage"
      description="Redefining growth with futuristic digital strategies. Experience lightning-fast results through direct 1-on-1 English & Spanish communication."
      primaryButton={{
        text: "Elevate your business today.",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Learn More",
        href: "#services",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/optical-fiber-background_23-2149301538.jpg"
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutMediaOverlay
      tag="Our Philosophy"
      title="Speed Meets Clarity"
      description="We believe digital marketing shouldn't be opaque. Our fast, direct communication ensures you are always in the loop. We serve you in both English and Spanish to ensure complete understanding and partnership."
      imageSrc="http://img.b2bpic.net/free-photo/world-population-day-still-life-concept-with-pawns_23-2149409018.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesArrowCards
      tag="Our Core Values"
      title="Built for Velocity"
      description="Experience a marketing partnership defined by responsiveness and professional agility."
      items={[
        {
          title: "Rapid Execution",
          tags: [
            "Speed",
            "Agility",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-hourglass-filled-with-sand_23-2151919210.jpg",
        },
        {
          title: "Global Communication",
          tags: [
            "English",
            "Spanish",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/3d-background-with-globe-programming-code_1048-5911.jpg",
        },
        {
          title: "Direct Collaboration",
          tags: [
            "1-on-1",
            "Direct",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/computer-network-digital-connection-technology-concept_53876-64976.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="product" data-section="product">
    <SectionErrorBoundary name="product">
          <FeaturesRevealCardsBento
      tag="Services"
      title="Digital Excellence"
      description="Custom marketing solutions designed to elevate your brand presence instantly."
      items={[
        {
          title: "SEO Optimization",
          description: "High-rank growth strategies.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/man-drawing-bulb-gears_1134-465.jpg",
        },
        {
          title: "Content Strategy",
          description: "Engaging narratives.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/arrow-with-bright-neon-colors_23-2151204927.jpg",
        },
        {
          title: "Brand Identity",
          description: "Futuristic design concepts.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/blurred-night-lights_23-2148139265.jpg",
        },
        {
          title: "Paid Ads",
          description: "High ROI campaigns.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/dark-brown-coffee-cup_53876-89034.jpg",
        },
        {
          title: "Social Growth",
          description: "Community impact.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/arrow-with-bright-neon-colors_23-2151205014.jpg",
        },
        {
          title: "Email Campaigns",
          description: "Direct communication.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/arrow-with-bright-neon-colors_23-2151205011.jpg",
        },
        {
          title: "Consulting",
          description: "Strategy guidance.",
          href: "#",
          imageSrc: "http://img.b2bpic.net/free-photo/blurred-night-lights_23-2148139272.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsIconCards
      tag="Results"
      title="Performance at Scale"
      description="Real metrics, real growth."
      metrics={[
        {
          icon: Zap,
          title: "Average Response",
          value: "< 1 hour",
        },
        {
          icon: Globe,
          title: "Languages Spoken",
          value: "2",
        },
        {
          icon: TrendingUp,
          title: "Client Growth",
          value: "300%",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonial" data-section="testimonial">
    <SectionErrorBoundary name="testimonial">
          <TestimonialTrustCard
      quote="Digital Vantage changed how we approach growth. The team is incredibly fast, and being able to communicate in Spanish made all the difference."
      rating={5}
      author="Elena Rodriguez, Founder of Innovate Solutions"
      avatars={[
        {
          name: "User 1",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-talk-summer-shirt-fashion-outdoors_1303-2894.jpg",
        },
        {
          name: "User 2",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-happy-senior-businessman-with-flipchart_1262-1744.jpg",
        },
        {
          name: "User 3",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-suit-looking-camera-meeting_1163-4654.jpg",
        },
        {
          name: "User 4",
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-laptop-sunglasses-man-using-phone_1303-2921.jpg",
        },
        {
          name: "User 5",
          imageSrc: "http://img.b2bpic.net/free-photo/image-stylish-working-woman-checking-her-messages-smartphone-holding-laptop-standing_1258-195355.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqSplitMedia
      tag="Questions?"
      title="Everything You Need to Know"
      description="Common questions about our digital marketing process."
      items={[
        {
          question: "How fast do you respond?",
          answer: "We pride ourselves on immediate responsiveness, usually within the hour.",
        },
        {
          question: "Can I communicate in Spanish?",
          answer: "Yes, we offer full support in both English and Spanish.",
        },
        {
          question: "Do you offer 1-on-1 sessions?",
          answer: "Yes, we focus entirely on dedicated direct communication.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/businessman-searching-laptop_53876-96083.jpg"
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Contact"
      text="Ready to elevate your digital presence?"
      primaryButton={{
        text: "Contact Us Now",
        href: "mailto:hello@digitalvantage.com",
      }}
      secondaryButton={{
        text: "Schedule a Call",
        href: "#",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
