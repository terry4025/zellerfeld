import { AnnouncementBar } from "@/components/announcement-bar"
import { Header } from "@/components/header"
import { HeroCarousel } from "@/components/hero-carousel"
import { Top10Slider } from "@/components/top-10-slider"
import { FeaturedIn } from "@/components/featured-in"
import { FeaturedNewReleases } from "@/components/featured-new-releases"
import { ValueProposition } from "@/components/value-proposition"
import { BrowseByCategories } from "@/components/browse-by-categories"
import { ClassicStyles } from "@/components/classic-styles"
import { ZellerfeldInTheWild } from "@/components/zellerfeld-in-the-wild"
import { ScrollingMarquee } from "@/components/scrolling-marquee"
import { CommunityCTA } from "@/components/community-cta"
import { SelectedCreators } from "@/components/selected-creators"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"
import { getHomePageData } from "@/lib/server/services/home-service"

export const dynamic = "force-dynamic"

export default async function Home() {
  const homeData = await getHomePageData()
  const top10Products =
    homeData.collections.find((collection) => collection.kind === "TOP_10")?.items ?? []
  const featuredNewReleases =
    homeData.collections.find((collection) => collection.kind === "FEATURED_NEW_RELEASES")?.items ?? []
  const classicStyles =
    homeData.collections.find((collection) => collection.kind === "CLASSIC_STYLES")?.items ?? []

  return (
    <div className="min-h-screen bg-[#E6E6E6] text-black font-sans">
      <AnnouncementBar />
      <Header />
      <main>
        <HeroCarousel slides={homeData.heroSlides} />
        <Top10Slider products={top10Products} />
        <FeaturedIn />
        <FeaturedNewReleases products={featuredNewReleases} />
        <ValueProposition />
        <BrowseByCategories categories={homeData.categories} />
        <ClassicStyles products={classicStyles} />
        <ZellerfeldInTheWild />
        <ScrollingMarquee />
        <CommunityCTA />
        <SelectedCreators creators={homeData.featuredCreators} />
        <Testimonials testimonials={homeData.testimonials} />
        <FAQ faqs={homeData.faqs} />
      </main>
      <Footer />
    </div>
  )
}
