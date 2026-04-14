"use client";

import HeroBanner from '@/components/HeroBanner';
import PromoSection from '@/components/PromoSection';
import CategorySection from '@/components/CategorySection';
import ProductSection from '@/components/ProductSection';
import CollectionBanner from '@/components/CollectionBanner';

export default function Home() {
  return (
    <>
      <HeroBanner />
      <CategorySection />
      <ProductSection />
      <CollectionBanner />
      <ProductSection />

    </>
  );
}
