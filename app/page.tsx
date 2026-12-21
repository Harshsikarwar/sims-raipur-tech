import AboutUs from "@/components/AboutUs/AboutUs";
import Contact from "@/components/Contact/Contact";
import Eligibility from "@/components/Eligibility/Eligibility";
import Header from "@/components/Header/Header";
import HeroBanner from "@/components/HeroBanner/HeroBanner";
import InternshipProgram from "@/components/InternshipProgram/InternshipProgram";
import Training from "@/components/Training/Training";
import Image from "next/image";

export default function Home() {
  return (
    <>
    <HeroBanner/>
    <InternshipProgram/>
    <Eligibility/>
    <Training />
    <AboutUs/>
    <Contact/>
    </>
  );
}
