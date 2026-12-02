import { useAuth } from "@/lib/AuthContext";
import MemberHome from "@/pages/MemberHome";
import Seo from "@/components/Seo";
import LandingNav from "@/components/landing/LandingNav";
import LandingSlideshow from "@/components/landing/LandingSlideshow";
import LandingFooter from "@/components/landing/LandingFooter";

export default function Landing() {
  const { isAuthenticated, authChecked } = useAuth();

  if (authChecked && isAuthenticated) return <MemberHome />;

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-foreground">
      <Seo
        title="MyPCOS - PCOS Symptoms, Diet & Fertility Support | Ask Dr. Tinc Anne"
        description="Get clear, trustworthy answers about PCOS from Dr. Tinc Anne - an AI expert devoted entirely to Polycystic Ovary Syndrome. Free to join."
      />
      <LandingSlideshow />
      <LandingNav />
      <LandingFooter />
    </div>
  );
}