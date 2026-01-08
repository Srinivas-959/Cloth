import Image from "next/image"

export default function HomePage() {
    return (
        <main className="w-full bg-[#f7f5f0] min-h-screen">
            {/* Header */}
            <header className="flex items-center justify-between px-16 py-6 border-b border-gray-200">
                <div className="text-xl font-bold tracking-widest text-[#2e2e2e]">VERSACNIC</div>
                <nav className="flex gap-10 text-sm font-medium text-gray-700">
                    <span className="hover:text-black cursor-pointer">New Arrival</span>
                    <span className="hover:text-black cursor-pointer">Categories</span>
                    <span className="hover:text-black cursor-pointer">Collection</span>
                    <span className="hover:text-black cursor-pointer">Blog</span>
                </nav>
                <div className="flex gap-6 text-gray-600">
                    <span className="cursor-pointer hover:text-black">🔍</span>
                    <span className="cursor-pointer hover:text-black">🛒</span>
                    <span className="cursor-pointer hover:text-black">👤</span>
                </div>
            </header>

            {/* Hero Section */}
            <section className="relative flex px-16 pt-16 pb-20">
                {/* Left side - Image */}
                <div className="w-1/2">
                    <div className="relative w-full max-w-[480px] h-[620px]">
                        {/* Replace with your actual image */}
                        <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300">
                            {/* Placeholder for hero image */}
                            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                                Hero Image
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right side - Text Content */}
                <div className="w-1/2 flex flex-col justify-center pl-24">
                    <div className="text-sm font-semibold text-gray-500 tracking-widest mb-4">
                        NEW COLLECTION
                    </div>
                    <h1 className="text-[76px] leading-[1.05] font-black tracking-tighter text-[#2e2e2e]">
                        BEAUTY
                        <br />
                        IN STYLE
                    </h1>
                    <p className="mt-8 text-base text-gray-600 max-w-md leading-relaxed">
                        Find the latest collections that suit your needs and tastes
                    </p>
                    <button className="mt-12 px-8 py-3 bg-[#2e2e2e] text-white text-sm font-semibold tracking-widest hover:bg-black transition-colors w-fit">
                        SHOP NOW
                    </button>
                </div>
            </section>

            {/* Categories Section */}
            <section className="px-16 mt-8 pb-20">
                <h2 className="text-sm font-semibold text-gray-500 tracking-widest mb-8">CATEGORIES</h2>
                <div className="grid grid-cols-4 gap-6">
                    {/* Category 1 */}
                    <div className="bg-white p-8 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                        <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">👗</div>
                        <h3 className="font-medium text-gray-800 mb-2">Women's Wear</h3>
                        <p className="text-sm text-gray-500">Elegant collections for her</p>
                    </div>

                    {/* Category 2 */}
                    <div className="bg-white p-8 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                        <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">👔</div>
                        <h3 className="font-medium text-gray-800 mb-2">Men's Wear</h3>
                        <p className="text-sm text-gray-500">Stylish outfits for him</p>
                    </div>

                    {/* Category 3 */}
                    <div className="bg-white p-8 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                        <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">👟</div>
                        <h3 className="font-medium text-gray-800 mb-2">Footwear</h3>
                        <p className="text-sm text-gray-500">Trendy shoes & sneakers</p>
                    </div>

                    {/* Category 4 */}
                    <div className="bg-white p-8 shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
                        <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">👜</div>
                        <h3 className="font-medium text-gray-800 mb-2">Accessories</h3>
                        <p className="text-sm text-gray-500">Bags, watches & more</p>
                    </div>
                </div>
            </section>

            {/* New Arrival Banner */}
            <section className="px-16 mb-20">
                <div className="bg-[#2e2e2e] text-white p-12 rounded-lg">
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-4">Spring Collection 2024</h2>
                            <p className="text-gray-300 max-w-lg">Discover our latest designs with fresh colors and patterns</p>
                        </div>
                        <button className="px-8 py-3 bg-white text-[#2e2e2e] font-semibold hover:bg-gray-100 transition-colors">
                            VIEW COLLECTION
                        </button>
                    </div>
                </div>
            </section>
        </main>
    )
}