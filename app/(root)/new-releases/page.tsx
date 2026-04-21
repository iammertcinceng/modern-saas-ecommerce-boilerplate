import NewReleasesClient from "./NewReleasesClient";

export const metadata = {
  title: "Yeni Çıkan Ürünler | SaaS Boilerplate",
  description:
    "SaaS Boilerplate'te son eklenen ürünleri keşfedin. Platformumuza eklenen en yeni araçları ve hizmetleri hemen inceleyin.",
  openGraph: {
    title: "Yeni Çıkan Ürünler | SaaS Boilerplate",
  },
};

export default function Page() {
  return <NewReleasesClient />;
}
