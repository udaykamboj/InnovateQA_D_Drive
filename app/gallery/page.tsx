import { useState } from "react"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { PageHeader } from "@/components/PageHeader"
import galleryData from "@/data/gallery.json"
import pageHeaders from "@/data/page-headers.json"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { genPageMetadata } from "@/lib/seo"
import siteMetadata from "@/data/siteMetadata"

export const metadata = genPageMetadata({
  title: pageHeaders.gallery?.title || "Gallery",
  description: pageHeaders.gallery?.description || siteMetadata.description,
  image: siteMetadata.socialBanner,
  canonical: `${siteMetadata.siteUrl}/gallery`,
})

const categories = [
  { value: "all", label: "All Photos" },
  { value: "Keynote", label: "Keynote" },
  { value: "Networking", label: "Networking" },
  { value: "Workshop", label: "Workshops" },
  { value: "Technical", label: "Technical" },
  { value: "Panel", label: "Panel" },
]

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const headerData = pageHeaders.gallery

  const filterByCategory = (category: string) => {
    if (category === "all") return galleryData
    return galleryData.filter((img) => img.category === category)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <PageHeader
        badge={headerData.badge}
        title={headerData.title}
        description={headerData.description}
        showCTA={headerData.showCTA}
      />

      {/* Gallery */}
      <section className="py-16">
        <div className="container mx-auto max-w-container px-8">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-8 flex-wrap h-auto gap-2">
              {categories.map((cat) => (
                <TabsTrigger key={cat.value} value={cat.value}>
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {categories.map((cat) => (
              <TabsContent key={cat.value} value={cat.value}>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filterByCategory(cat.value).map((image) => (
                    <Dialog key={image.id}>
                      <DialogTrigger asChild>
                        <button className="group relative aspect-square overflow-hidden rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2">
                          <img
                            src={image.url || "/placeholder.svg"}
                            alt={image.caption}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-end p-4">
                            <span className="text-primary-foreground text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                              {image.caption}
                            </span>
                          </div>
                        </button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl p-0 overflow-hidden">
                        <img src={image.url || "/placeholder.svg"} alt={image.caption} className="w-full h-auto" />
                        <div className="p-4 bg-card">
                          <p className="font-medium">{image.caption}</p>
                        </div>
                      </DialogContent>
                    </Dialog>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  )
}
