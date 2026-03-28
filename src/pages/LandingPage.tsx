import { motion } from "motion/react";
import { Verified, Clock, Brain, Star, Quote, ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-surface-dim">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRELkCKRDtk5ErtI96iJsOaQMrqJ2P8pYRMuUPRn4OTXyTGPFhNLbvEDYgBg5mNPYvZpFbu38AC4qgKkKSKn7xDFjdS7ntFwS_IZhe-o6K0iIXpKuDI0VGNBz0aNb2ktrEyzEdu063myV9cLlsCcTmcPh-NpoUiBy5HKMuae-kaUBJJ3QPBBH_bkTU5SeAoNaqD67K_OECl5dhpxCvYxufSwPmRQoJk_jjvxCBmm3STAJGgLcv4-x-9xpsNEqtdIyIp9Fk6rcECA"
            alt="Professional Brow Design"
            className="w-full h-full object-cover opacity-80 mix-blend-multiply filter contrast-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-dim via-surface-dim/40 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block font-label text-sm uppercase tracking-[0.2em] text-secondary mb-6">
              Elevate your mastery
            </span>
            <h1 className="font-headline text-5xl md:text-7xl leading-tight text-on-background mb-8">
              Domina el Arte de las <span className="italic text-primary">Cejas</span> y Transforma tu Carrera
            </h1>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link
                to="/courses"
                className="px-10 py-4 bg-secondary text-on-secondary font-medium rounded-md hover:bg-primary hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-secondary/20 text-center"
              >
                Explorar Cursos
              </Link>
              <Link
                to="/shop"
                className="px-10 py-4 bg-surface-container-highest/70 backdrop-blur-md text-on-surface font-medium rounded-md hover:bg-white transition-all duration-300 text-center"
              >
                Comprar Productos
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { icon: Verified, title: "Certificación Internacional", desc: "Valida tus habilidades a nivel global con nuestros programas acreditados." },
              { icon: Clock, title: "Aprende a tu Ritmo", desc: "Acceso de por vida a contenido actualizado desde cualquier dispositivo." },
              { icon: Brain, title: "Soporte Personalizado", desc: "Mentores expertos listos para guiar cada paso de tu formación artística." }
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <benefit.icon className="text-secondary w-8 h-8" />
                </div>
                <h3 className="font-headline text-xl mb-3 text-on-surface">{benefit.title}</h3>
                <p className="text-on-surface-variant font-body leading-relaxed max-w-xs">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="font-label text-xs uppercase tracking-widest text-secondary mb-2 block">Educational Excellence</span>
              <h2 className="font-headline text-4xl md:text-5xl text-on-surface">Nuestros Cursos Destacados</h2>
            </div>
            <Link to="/courses" className="text-secondary font-medium border-b border-secondary/30 pb-1 hover:border-secondary transition-all">
              Ver todos los cursos
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Course Card 1 */}
            <motion.div whileHover={{ y: -10 }} className="bg-surface-container-lowest overflow-hidden group">
              <div className="aspect-[4/5] overflow-hidden relative">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHyHmByVH9v94BhyqeeYWv8yAooyBJF2GeUsmpW8k-5FkXcaMduPFchQd5fopmU6HnTFe9ESPfLRTWxgv1-ybWA8bZvC9Qg5FTbo9kfTOgZvb_6MKPSpNmdBSP_Mv1k0_jau0ofQV2QzU5itclQ5zKZ9udWVV91i8bNLSrGkbCqQIdYfm_9-8mGq5Y0ooMM7l_YeVx7OKTCt3_S4TgHVmReyUoizN-6Vp3_Kd1a9B8zsvl8rVJEoygh-A4mf1AfuSEW8aQQBAMAQ"
                  alt="Microblading Masterclass"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-label uppercase tracking-widest text-on-surface">Bestseller</div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-1 mb-3 text-secondary">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                  <span className="text-xs text-on-surface-variant ml-1">(124)</span>
                </div>
                <h3 className="font-headline text-2xl mb-4 group-hover:text-secondary transition-colors">Microblading: La Guía Definitiva</h3>
                <p className="text-on-surface-variant font-body text-sm mb-6 line-clamp-2 leading-relaxed">
                  Domina la técnica de trazos hiper-realistas que está revolucionando la industria de la belleza.
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-outline-variant/30">
                  <span className="font-headline text-xl text-secondary">$299.00</span>
                  <Link to="/courses/microblading" className="text-xs font-label uppercase tracking-widest font-bold hover:text-secondary transition-colors">Detalles</Link>
                </div>
              </div>
            </motion.div>

            {/* Course Card 2 */}
            <motion.div whileHover={{ y: -10 }} className="bg-surface-container-lowest overflow-hidden group">
              <div className="aspect-[4/5] overflow-hidden relative">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAA-SeDXOIPKDkIG0UtpD4--Qm7d4td0KRffr55VsdD5RDlShCZrEF6ds3W8K6citow1jtzCDk_4ykvhvBiO4awY6idaqRMI34J3kaeuJ8qQfSP8vBkAKjVO5p23CkLT5Doag-RKQPRH3YZBWYAvCZPhxJSc08qWLtdEvjUKwxWdgdOLw5RffD6tFwSrHD-sLJxWd_xCZ8G-R4iANd0pFEJcR8heLgPtWPfV4A9SpU7iQmrmI6rLIJZ_bSRNPsHxrJ5b1b5CmY5KA"
                  alt="Brow Lamination Course"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-1 mb-3 text-secondary">
                  {[...Array(4)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                  <Star className="w-3 h-3" />
                  <span className="text-xs text-on-surface-variant ml-1">(89)</span>
                </div>
                <h3 className="font-headline text-2xl mb-4 group-hover:text-secondary transition-colors">Diseño & Laminado Orgánico</h3>
                <p className="text-on-surface-variant font-body text-sm mb-6 line-clamp-2 leading-relaxed">
                  Aprende a crear el look 'fluffy' más buscado con productos orgánicos y técnicas seguras.
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-outline-variant/30">
                  <span className="font-headline text-xl text-secondary">$185.00</span>
                  <button className="text-xs font-label uppercase tracking-widest font-bold hover:text-secondary transition-colors">Detalles</button>
                </div>
              </div>
            </motion.div>

            {/* Course Card 3 */}
            <motion.div whileHover={{ y: -10 }} className="bg-surface-container-lowest overflow-hidden group md:translate-y-12">
              <div className="aspect-[4/5] overflow-hidden relative">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD7KL4XpKsrZLcKzV6HuEyWDd6_ohrkUyxRyd8h2lYV45Hx38aOPCntaMozjAhYwG0H0238QxNBy4qRJRUs1CGQuMdSNitDfbiTdlplHP_Ic9QLXXoAYLBn2zVT9l6qz_0M_BP3QJttVEL7mQaam6HMkC8tGcZxN1NWqMBPAxQRbS69l4M9ZISOWTnLJvIiReyGDodoFZQajNk5RGLAO5jgWZyYJKPyrTNA-7ksTvWvi5k25mgbp3GRBgn5W52BL-K3L2PmxT7gFw"
                  alt="Expert Business Training"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-1 mb-3 text-secondary">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                  <span className="text-xs text-on-surface-variant ml-1">(56)</span>
                </div>
                <h3 className="font-headline text-2xl mb-4 group-hover:text-secondary transition-colors">Business Atelier: Tu Propio Salón</h3>
                <p className="text-on-surface-variant font-body text-sm mb-6 line-clamp-2 leading-relaxed">
                  La guía de negocios para artistas de cejas. Marketing, finanzas y fidelización.
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-outline-variant/30">
                  <span className="font-headline text-xl text-secondary">$450.00</span>
                  <button className="text-xs font-label uppercase tracking-widest font-bold hover:text-secondary transition-colors">Detalles</button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-32 bg-surface-container-high/50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
            <h2 className="font-headline text-4xl mb-4">Productos Premium</h2>
            <p className="text-on-surface-variant max-w-lg mx-auto">
              Herramientas y fórmulas de grado profesional seleccionadas por Chio para resultados de atelier.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Aceite Revitalizante Orgánico", price: "$42.00", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUbQNwDUA6ff4JiS3kwHEIgSvcKN2EPdHIpaluuAR5dWIfurqDX-6DpalzHnftoU04t8EiI-pHeZA7QIJkf7NRoKnR2-IbkR-CAp5R5TFDQTBck729Jq-lmgFW7APCBkmjLznvGz0R2EBAhmgQpRuFmsiOWGMVrhB97XY2GNcKy7Hr3MpuKOmSUgHbnFjPWIZGIRy5bherOKxwWvbtAytCNbgMk3_OM63HSsTCmbpwMLbWTVbFVK19v_0EKYyUU8AR5OE17Ov3YQ", offset: false },
              { name: "Pinza de Precisión Pro-Matte", price: "$28.00", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtjg5lPtAXRbnFxVNE_r1sBe27ZaDjdXs3Okg8fvZJelI4fOIZchoChpDT3XYCH3pe9m-FXxGjVySMVxB-Z1GMW8yDuhVjRyJDbE0ZhcPoY1T3H04Sw7w_Zkvg7xGCApHB_tAXDD4kNcVwKusviJZeVCRTBVlGh9NdJWP3HWO8anjHqMq_yC_2D3ZXa_pegKTtYtuq6g86KFjSl8FQwmU41r667HA9UON-ACaRBTvQHhRT9mieXobA0fn49YqrmSTUIpU_2zMv7g", offset: true },
              { name: "Styling Gel: Sculpt & Hold", price: "$35.00", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2i7C86iW7zSqAYtv3AwXPPmNyyEvA-X-R7c5uJfi3zko2EK-FTj23OAXTDlu81ofAsK3FOIx5-h0ldi6b0OdMlIc8x86SRmT2ICG-InFkqzBxfJzg-Th-HtMlsvdqYB_sUNw6LOfpPFCwhtlrINuj7WmmJR9_YQcbaSz5XjlgODyQUiP_Wjr2paMy9Mjoz0v14wEGrTHMHDLUrR2gWb7n3JeCQUdugK7mihJDbqVN6RkB3rx10X5ZbCqwTkYsCh9NM76WoCVw8A", offset: false },
              { name: "Kit Laminado en Casa", price: "$65.00", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC3ZpraVgJ3wMEBiPblH4nH9F_lLs6q6SACnXYGxTbeXNrWgCqgmaPo0fc8lSrJCnhhk1wJcRKw7WehchcPGaOkOVEHsgyp6JRk1FSWL39QdkCyOh4XhHT3lX6Rp7hokdyGZIYYFeC2agTCG512_aCXVk7H6t8PgnjHWcJSXJduhdsVz4d3CT5Cp7zRIguwQeQ7HBstz0msNKcw_8Go4VE2ITPTimsYMg09ij5BAYKH-_jINP1oKHvK914do_JD_vithKZ0oRPRkQ", offset: true }
            ].map((product, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className={`group cursor-pointer ${product.offset ? 'translate-y-8' : ''}`}
              >
                <div className="aspect-square bg-white overflow-hidden mb-4 relative">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <button className="absolute bottom-4 left-4 right-4 bg-on-surface text-white py-3 text-xs font-label uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                    Añadir al carrito
                  </button>
                </div>
                <h4 className="font-medium text-sm text-center">{product.name}</h4>
                <p className="text-secondary text-center text-sm mt-1">{product.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] bg-surface-dim overflow-hidden ml-8">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCebzA9OEX5zuQ1ErCz4YgIdhdWtGgya7M00Y2mC6ibVAqM8qlgABjmdhqeHj1VJque4Ql3qvn1Y0-xxmxN_kQ9pGTcr4vi6Nr-QBL179rUZMMp2fSnK9iggN3U3FdlAyfa76RLxL2DanCuIGec6ayn0rzNd1E70RUdmibx2EHXf-ocQL8C7F5rCIgnbSzQO42uJTG8QYt1KdoyL5aY7FzQYGpTLH98ecvDoSI8a5tBPjQOQErYvEUa66BwT9EuSrqdzvK9orP2BA"
                  alt="Successful Student"
                  className="w-full h-full object-cover grayscale-[20%]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-4 bg-secondary p-12 text-on-secondary max-w-md hidden md:block">
                <Quote className="w-10 h-10 opacity-50 mb-4" />
                <p className="font-headline text-xl leading-relaxed italic mb-6">
                  "Chio Brows Academy cambió mi vida profesional. Pasé de ser una principiante a tener mi propia agenda llena en menos de 6 meses."
                </p>
                <span className="font-label text-xs uppercase tracking-widest opacity-80">— Elena R., Fundadora de ER Studio</span>
              </div>
            </div>
            <div className="flex flex-col gap-12">
              <div className="border-l-2 border-outline-variant/30 pl-8">
                <p className="text-on-surface font-body italic mb-4">"El contenido es increíblemente detallado. No solo aprendes la técnica, sino también cómo tratar al cliente como un artista."</p>
                <span className="font-label text-xs uppercase tracking-widest text-secondary">— Martina G.</span>
              </div>
              <div className="border-l-2 border-outline-variant/30 pl-8">
                <p className="text-on-surface font-body italic mb-4">"Las clases en vivo y el soporte por WhatsApp hicieron toda la diferencia. Nunca me sentí sola en mi proceso."</p>
                <span className="font-label text-xs uppercase tracking-widest text-secondary">— Sofía L.</span>
              </div>
              <div className="pt-8">
                <p className="font-headline text-3xl text-on-surface mb-6">Únete a más de <span className="italic text-secondary">2,500</span> artistas formadas.</p>
                <button className="px-8 py-3 bg-on-surface text-white text-xs font-label uppercase tracking-widest hover:bg-secondary transition-colors">Leer más historias</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8 mb-12 flex justify-between items-end">
          <h2 className="font-headline text-3xl">Síguenos en @ChioBrows</h2>
          <a className="flex items-center gap-2 text-sm text-secondary hover:underline" href="#">
            Instagram Feed <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-1">
          {[
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCAqkzFnWvjUnVJ_qzG28cbZKQnLP8_x9a3Z2esY09_oalPeKggqFCYRvbKsJULkLtWmlYJ3fLDCXfqM7Ea5pQicFuI3su5BfQVhZ7pZIuQcfEwHmWoTJxxbIKRLVBC20sxhbZ0OiZvhKO2L3dL8bmRy0AJDf3P5dTn2q8k24PZdd9dGQmxiCqCJg3_uVSft6lrGGPbB63Bxr2czZdiDWASiVqMm5F_8ZJXNEzeYVJp0nBWfD-5YacCQc3YWnN9KBoyszT6xcac2w",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB-3eqQ7T_xW_sVgphcvz7ZHJ_LRK1NEGrrNTc6jBc7TagSYeyV-CNWFmomB6_whBAk-GTNRx6Wc9HvX_cnfYbQC0vB16mVSbr_bUdWnX9vgHcKI1OY7iUx3-tBY_VfI4cJU9W-UzaiItA-mKWluUBW7sv9OBnbI3wEVS034C3fME_yCNH0soBKfg19ts6stq5E9V-WroIr6OXeIcwmolj85MKxccP5myPND2LNNn5l-7gA9LyspiifMFv5t_NV7HMLc-cfp3pL1Q",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBvceSSSXV_PzUdfa80o3CCcXRQaLphjk2y0-WMccXrDncZ99QfnwN_e_NAw_HtHRi-xi1eazkRL1_qKEqWYglfxehkThDNpJbKR9tsZcGWgzOyGdRp001M1JXIC2pmTMIdoo9xnW80x7suYnarblQAoswG6PDlqedsMHqEHqGbU2eBDAmkqNlwKEFECq4JmrvLPUbO_5QYvoKcRX6gtOTJXDckAkSWxx7tfyztYxDraGCJcA2BfMYqQxY6LSzadcQ5q7I_XDBgWQ",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAtpkjVpqV_vVxBtwZmNmt1c6Pg09912ckpeXRNEmwEqtlPbLJPFxwqnOObRCdXIpR-oRfhfCQlM-MEPScJVv8XbaLFcgc2WKEKyGHivAy9vlIHJ5TamevAb7czdZ94AwNy2dLG5mw1054vEicRO1JDq7cOo6hh88xGvy1r6_bUvppbA_ZKMt14tRu6PkadAogY44G9t8T8jkqdwOoPuvHgnA0alyD-wd7QXQ6OELER5RlSQfcQyHVAit4DmXGcQE6aCKqspXGPHw",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCwkCoIr4zP7FCjYHiEI-hvyVEcNweNP8RCLeXYnCeotTaI2uYDeuN5kf_g7eon_0owOBmW5NEDiZfYJvQXwseCfWFoW1MqEfVWlZNBeWRHbdESETHlDvKZ5qrrarFv4Fc9MjhJD1bdBOXs2UTrJtKx7M6WkYsXXxI8bHaSeCWzSukcJkk-h7xbfFoz96VvemBGeiSTLepAPt5OhcmdfrOHvkFeM54fiWodAafY8rF-SHGAI5rqQ8ERguJsySipMzFUVsNBThlY2Q",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAFH1XKMwlIRNQ1oZFJsV3uRYwCXKEsbGhws9FOQJhp-nfdvkR3lLB_0GwWNeb-MLMUtVv04X5zmi81HIkgYKe3bebxq6frHR7lMkXNCP2On0L0mmgvFBOdHU8_PzOdyI1uXULL150RBiKbgnoabNb9AnZli1KjKPT_siHt8j-wI7BEESjT7BVks3cFrusJu3JVcT2FxBeHjGYnuvcQZIVPQIFa84xMU58pRVt5fPzAvOWWgqWl0X9xjcauAbSeq2qw1FHDfgcEqQ"
          ].map((url, i) => (
            <div key={i} className="aspect-square bg-zinc-200 overflow-hidden">
              <img
                src={url}
                alt={`Gallery ${i}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-32 overflow-hidden bg-surface-container-highest">
        <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
          <h2 className="font-headline text-5xl md:text-6xl mb-8">¿Lista para empezar tu transformación?</h2>
          <p className="text-on-surface-variant text-lg mb-12 max-w-xl mx-auto leading-relaxed">Únete a nuestra academia y descubre el potencial de tu talento creativo hoy mismo.</p>
          <button className="px-12 py-5 bg-secondary text-on-secondary rounded-md hover:shadow-2xl hover:shadow-secondary/30 transition-all flex items-center gap-3 mx-auto group">
            <MessageCircle className="w-6 h-6" />
            <span>Hablar por WhatsApp</span>
          </button>
        </div>
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-secondary-container/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-tertiary-container/20 rounded-full blur-[120px]"></div>
      </section>
    </div>
  );
}
