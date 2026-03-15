import { getProductReviews, getProductReviewStats } from '../../lib/data'; // Mocked backend call for now
import { notFound } from 'next/navigation';

// 1. DYNAMIC METADATA GENERATION FOR SEO
export async function generateMetadata({ params }) {
    // In a real app, this would be a fetch to Firestore/PostgreSQL
    // const product = await fetchProductFromDB(params.id)
    const product = { name: "Hyaluronic Acid Serum", price: 29.99, description: "Deep hydration serum." };

    if (!product) return { title: 'Product Not Found' }

    return {
        title: `${product.name} | ZaraBeauty`,
        description: product.description,
        openGraph: {
            title: `${product.name} - Buy Online | ZaraBeauty`,
            description: product.description,
            images: ['https://example.com/product-image.jpg'],
            type: 'website',
        },
        twitter: {
            card: 'summary_large_image',
        }
    }
}

// 2. SERVER SIDE RENDERED PAGE
export default async function ProductPage({ params }) {
    // Fetch data on the server before sending HTML to the browser!
    // const product = await fetchProductFromDB(params.id)

    return (
        <main className="container mx-auto px-4 py-8">
            {/* 3. JSON-LD STRUCTURED DATA FOR GOOGLE RICH SNIPPETS */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org/",
                        "@type": "Product",
                        "name": "Hyaluronic Acid Serum",
                        "image": [
                            "https://example.com/product-image.jpg"
                        ],
                        "description": "Deep hydration serum.",
                        "sku": "0446310786",
                        "mpn": "925872",
                        "brand": {
                            "@type": "Brand",
                            "name": "ZaraBeauty"
                        },
                        "offers": {
                            "@type": "Offer",
                            "url": `https://zarabeauty.com/products/${params.id}`,
                            "priceCurrency": "INR",
                            "price": "2499",
                            "itemCondition": "https://schema.org/NewCondition",
                            "availability": "https://schema.org/InStock",
                        }
                    })
                }}
            />

            <h1>Hyaluronic Acid Serum</h1>
            <p>This page is now Server-Side Rendered by Next.js. Search engine crawlers will see this immediate HTML, massively boosting SEO compared to the old Vite SPA!</p>

            {/* Existing React Components like <ProductDetail /> would be imported here as Client Components */}
        </main>
    )
}
