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
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-foreground">
      <Seo
        title="MyPCOS - PCOS Symptoms, Diet & Fertility Support | Ask Dr. Tinc Anne"
        description="Get clear, trustworthy answers about PCOS from Dr. Tinc Anne - an AI expert devoted entirely to Polycystic Ovary Syndrome. Free to join."
      />
      <LandingNav />
      <div className="relative min-h-0 flex-1">
        <LandingSlideshow />
      </div>
      <LandingFooter />
    </div>
  );
}