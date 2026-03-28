import { motion } from "motion/react";
import { Search, ShoppingBag, ArrowRight } from "lucide-react";

const products = [
  { id: 1, name: "Serum Renovador de Noche", category: "Post-Treatment Care", price: "85.00€", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBooTHXytkUHT3Zr2ojoNgfoR29loW-OAbmYBdLX2Ea-wQDUExVcuAp2ATz85zAHzqPRiwAo-PU2vQ5mMleK0OTxFfbPeOv5UcmhVERFxwM39cXAOCo7WYid73gqodZhcsHu-Kl2VtufuCQUlFihqcCMoCpDJnwqYsrk4z4muGDv5f64Ij2-HmM103C1cWjV3llr5s8fSuHSkWaDmFHsZ0O_69NIPsOs66SS_9BZDOZ841XxlKX67KpXjjgP66YGJhYL-08xkHAtw", offset: false },
  { id: 2, name: "Set Pinzas de Precisión Luxe", category: "Stainless Steel Gold Edition", price: "42.00€", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjDxKkfvv5zvAyvvGEhBEvDKjYWogSHTwcXt9C0QEGZP5j98EAQXvo92q64bhZrnOyjrtY4rTBbMJzv7Zrq7M_OHYfC3VRQIEqH7DNpE4EwG6w8oykInuYhAgcdT9cYJhiYzuVvHqd_M411EpzIXP-Seu0g52smp0vDP9GMrxHgWip2dd5H_U3sEDZE4_GC0rJSuVcTv5q2GAELwBW-udGdIVNDwErfp4HghPxC2smYH232ekjdA4L8Y5AGr7gOvnB9SQwQv0iKw", offset: true },
  { id: 3, name: "Crema Calmante CBD", category: "Post-Microblading Soothe", price: "34.50€", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzYj2twI_7iE8W3gXrCw4OgAeRje-TarAEAomUVPw_lZqXA7wYf9IO04fd5Dma8e-hhT7L5p7JQjsv0PAaDbF4s2rpQPn1PEuJz_tEfSJc-kJodDYcONxsPOW2wzCRP-TAOe5fV8SD-2EPeZ5zsLK6N9GCKIZdP_pTF55KjtO666I5ieVrybyjPwHfwET8H4UNLLE9hbTChVJLxd7Dhe6hxrc9bANdBz-o2KUPfLCv1xOSOXfY651-ruu10pez0anhmmfOtCo6wQ", offset: false },
  { id: 4, name: "Pigmento Orgánico Terra", category: "Shade: Warm Espresso", price: "120.00€", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuANp4v2OCvaXbJWa0Uka_x9sSkDCv9DMReI5iK2_JCRb_nn-tQTMMdqEOpo3YXosWyBgg0keBoe2Vedb65dgAIyzDxHdRG4VgpkpHKNCQP8fqP9hfqA3_J34BlQO596aNUSZZCnROPWqQQGBukg4r_bwg_goVSB_L6AGjczM552go2yGT0gzkubPPQ_5oY4sQO1mXy7Ksp5pAci8b2emgz8XtLMyxNncb3qM5yPUkn2YEUY33pHUvlvph-gbUlsIHZAeKMo9JbDXQ", offset: true },
  { id: 5, name: "Aceite Nutritivo de Cejas", category: "Natural Growth Stimulator", price: "28.00€", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCL5dnZEVccTWFfskpEnF5x4NzZzNvYwW4zC2KpH4-KgOO_LP1psZL96xardWbmU1zos1OZ2ZSmPloB3iWCbpMEdo8wBp1jXgAzdVIiAcqbXFg0Qd7Rgjl-Fl1CxQeHsW7G3zwWnSHD56Z9fq9XFjYp_kHQQLKiDdyHNrFlXVPiyorEV8sQmdBSeVkkoZqgNqZGGNpIsOqAQzFjihHu7UcNUR8syGKwcjzXPXt9Ue5h2ol9G45Rm-9x5QNHDimV8jfwA5hF3HI9JA", offset: false },
  { id: 6, name: "Pincel Micro-Stroke 01", category: "Synthetic Vegan Hair", price: "19.00€", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcoiJFT_FewcqvN_PiZXKuKWjk7QZMR7ZtNEiGrdvqFncwl53glhNBM0f8xD6ZR2gKIi-MalrC4NUtXOsnKK3mDFCeGK3pL3yTaKjOggxosDErnHD_XjZ6ZK67ApUOngHVbGI5PW-Aenj71G2P-_yWkdHk-ei0eLOXBA1zf_Vr3kejMHhj5qwZ_nLDjtFQ0dBnQID6GzJwx4t7x9v7-274NpTbGrg-__Kcqf25sxr7qz4e0sZbzvhl2QAJx2oQFFc6mQdTIiyUdQ", offset: true },
  { id: 7, name: "Mascarilla de Hidrogel", category: "Pack of 5 Sessions", price: "45.00€", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAGIpNqCiWWEztSkU07EehNb0wwALQoGuni1zjI-006Fa_Ub-LZhp6y_Fe6hKUGn5yA1BxDL5kBUCexpsJIvtEnVhCArsFCU_lJGSVIU-nzHDJoqsEK9Ji3_niESGe6N9G8KL9A2rnPF69UEA5xFUKgzOMTNMDCyKpoax21FzP9a867X__QI8A2Xyt2QH1B4u7xWtX_E2vIMmJIg0FKT8Y0NQ9KXWE4qCCPWIiBwuH7vu38V0NRObzcHzn6ALLLslZMp5GeGgDuA", offset: false },
  { id: 8, name: "Lápiz de Diseño Architect", category: "Ultra-Hard Pigment", price: "22.00€", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQPnVKseTkdCx1aDhrX_103lCho5TzLkUvvv7kyh4ShrTyhMn7IYjHjQw4Yt9ko4dKmtzESJpDuuUiBnxrgH4XU3PNSjf-ZX5O8R5aCaW1CPRFbjxfGrBFsYDkVAq0WGbOZJJz0AyYpaqHFyA6DmwbN0v70r505A1JwHU2ECR71eJ_oNguxTR7zT33AN3mo43-h-EMRD9bI5TENLCOyjes2MG91oUfVa7DOkeM4_HhbrQGjgwnNYDSVAW3pBRsryxTdNlF4sAElg", offset: true },
];

export default function ShopPage() {
  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-6">
      <header className="mb-16 mt-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="font-label text-xs uppercase tracking-[0.2rem] text-secondary mb-3 block">Professional Selection</span>
            <h1 className="text-5xl md:text-6xl font-headline font-medium text-primary leading-tight">Skincare & Brows Essentials</h1>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-body text-on-surface-variant max-w-xs leading-relaxed italic border-l-2 border-outline-variant pl-4">
              Curated by master artists for those who demand excellence in every stroke.
            </p>
          </div>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Side Filter */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="sticky top-32 space-y-10">
            <div>
              <h3 className="font-headline text-lg mb-6 border-b border-outline-variant/30 pb-2">Categorías</h3>
              <ul className="space-y-4">
                {["Herramientas", "Cremas & Serums", "Pigmentos Master"].map((cat, i) => (
                  <li key={i}>
                    <label className="flex items-center group cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked={cat === "Cremas & Serums"}
                        className="rounded-sm border-outline-variant text-secondary focus:ring-secondary mr-3 w-4 h-4"
                      />
                      <span className={`font-body text-sm ${cat === "Cremas & Serums" ? 'text-secondary font-semibold' : 'text-on-surface group-hover:text-secondary'} transition-colors`}>
                        {cat}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-headline text-lg mb-6 border-b border-outline-variant/30 pb-2">Acabado</h3>
              <div className="flex flex-wrap gap-2">
                {["Mate", "Natural", "Glow"].map((finish) => (
                  <button
                    key={finish}
                    className={`px-3 py-1 border rounded-full text-[10px] font-label uppercase tracking-wider transition-colors ${
                      finish === "Natural" ? "border-secondary bg-secondary text-on-secondary" : "border-outline-variant hover:bg-surface-container-high"
                    }`}
                  >
                    {finish}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <section className="flex-grow">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {products.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`group flex flex-col ${product.offset ? 'md:translate-y-8' : ''}`}
              >
                <div className="aspect-[4/5] bg-surface-container-low overflow-hidden relative mb-6">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <button className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md py-3 text-[10px] font-label uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Añadir al Carrito
                  </button>
                </div>
                <h3 className="font-headline text-primary text-lg mb-1">{product.name}</h3>
                <p className="font-body text-xs text-on-surface-variant mb-3">{product.category}</p>
                <p className="font-body text-secondary font-bold text-sm">{product.price}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>

      {/* Floating Cart Indicator */}
      <div className="fixed bottom-8 right-8 z-40">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-secondary text-on-secondary px-6 py-4 rounded-xl shadow-xl flex items-center gap-4 group cursor-pointer hover:bg-primary transition-colors duration-300"
        >
          <ShoppingBag className="w-5 h-5" />
          <div className="flex flex-col">
            <span className="text-[10px] font-label uppercase tracking-widest opacity-80">Tu Carrito</span>
            <span className="font-body font-bold text-sm">3 Items - 161.50€</span>
          </div>
          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
        </motion.div>
      </div>
    </div>
  );
}
