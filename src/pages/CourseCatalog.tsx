import { motion } from "motion/react";
import { Search, Filter, Star, Clock, Users } from "lucide-react";
import { Link } from "react-router-dom";

const courses = [
  { id: 'microblading', title: "Microblading: La Guía Definitiva", category: "Masterclass", price: "$299.00", rating: "4.9", students: "2,450", duration: "12h", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHyHmByVH9v94BhyqeeYWv8yAooyBJF2GeUsmpW8k-5FkXcaMduPFchQd5fopmU6HnTFe9ESPfLRTWxgv1-ybWA8bZvC9Qg5FTbo9kfTOgZvb_6MKPSpNmdBSP_Mv1k0_jau0ofQV2QzU5itclQ5zKZ9udWVV91i8bNLSrGkbCqQIdYfm_9-8mGq5Y0ooMM7l_YeVx7OKTCt3_S4TgHVmReyUoizN-6Vp3_Kd1a9B8zsvl8rVJEoygh-A4mf1AfuSEW8aQQBAMAQ" },
  { id: 'lamination', title: "Diseño & Laminado Orgánico", category: "Technique", price: "$185.00", rating: "4.8", students: "1,120", duration: "8h", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAA-SeDXOIPKDkIG0UtpD4--Qm7d4td0KRffr55VsdD5RDlShCZrEF6ds3W8K6citow1jtzCDk_4ykvhvBiO4awY6idaqRMI34J3kaeuJ8qQfSP8vBkAKjVO5p23CkLT5Doag-RKQPRH3YZBWYAvCZPhxJSc08qWLtdEvjUKwxWdgdOLw5RffD6tFwSrHD-sLJxWd_xCZ8G-R4iANd0pFEJcR8heLgPtWPfV4A9SpU7iQmrmI6rLIJZ_bSRNPsHxrJ5b1b5CmY5KA" },
  { id: 'business', title: "Business Atelier: Tu Propio Salón", category: "Business", price: "$450.00", rating: "5.0", students: "560", duration: "15h", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7KL4XpKsrZLcKzV6HuEyWDd6_ohrkUyxRyd8h2lYV45Hx38aOPCntaMozjAhYwG0H0238QxNBy4qRJRUs1CGQuMdSNitDfbiTdlplHP_Ic9QLXXoAYLBn2zVT9l6qz_0M_BP3QJttVEL7mQaam6HMkC8tGcZxN1NWqMBPAxQRbS69l4M9ZISOWTnLJvIiReyGDodoFZQajNk5RGLAO5jgWZyYJKPyrTNA-7ksTvWvi5k25mgbp3GRBgn5W52BL-K3L2PmxT7gFw" },
  { id: 'color-theory', title: "Teoría del Color Avanzada", category: "Theory", price: "$95.00", rating: "4.7", students: "890", duration: "4h", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAqkzFnWvjUnVJ_qzG28cbZKQnLP8_x9a3Z2esY09_oalPeKggqFCYRvbKsJULkLtWmlYJ3fLDCXfqM7Ea5pQicFuI3su5BfQVhZ7pZIuQcfEwHmWoTJxxbIKRLVBC20sxhbZ0OiZvhKO2L3dL8bmRy0AJDf3P5dTn2q8k24PZdd9dGQmxiCqCJg3_uVSft6lrGGPbB63Bxr2czZdiDWASiVqMm5F_8ZJXNEzeYVJp0nBWfD-5YacCQc3YWnN9KBoyszT6xcac2w" },
];

export default function CourseCatalog() {
  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-6">
      <header className="mb-16 mt-8">
        <span className="font-label text-xs uppercase tracking-[0.2rem] text-secondary mb-3 block">Academy Programs</span>
        <h1 className="text-5xl md:text-6xl font-headline font-medium text-primary leading-tight mb-6">Course Catalog</h1>
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <input
              type="text"
              placeholder="Search courses..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-outline-variant/30 rounded-xl focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all"
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <button className="flex items-center gap-2 px-6 py-3 bg-white border border-outline-variant/30 rounded-xl text-sm font-label hover:bg-surface-container-low transition-all">
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>
            <select className="px-6 py-3 bg-white border border-outline-variant/30 rounded-xl text-sm font-label hover:bg-surface-container-low transition-all outline-none">
              <option>Newest First</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Most Popular</option>
            </select>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {courses.map((course) => (
          <motion.div
            key={course.id}
            whileHover={{ y: -8 }}
            className="bg-white rounded-3xl overflow-hidden border border-outline-variant/20 group shadow-sm hover:shadow-xl transition-all duration-500"
          >
            <Link to={`/courses/${course.id}`} className="block relative aspect-[4/3] overflow-hidden">
              <img
                src={course.img}
                alt={course.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-label uppercase tracking-widest text-on-surface rounded-md">
                {course.category}
              </div>
            </Link>
            <div className="p-8">
              <div className="flex items-center gap-1 mb-3 text-secondary">
                <Star className="w-3 h-3 fill-current" />
                <span className="text-xs font-bold">{course.rating}</span>
                <span className="text-[10px] text-on-surface-variant ml-1 uppercase tracking-widest">Rating</span>
              </div>
              <Link to={`/courses/${course.id}`}>
                <h3 className="font-headline text-2xl mb-4 group-hover:text-secondary transition-colors leading-tight">
                  {course.title}
                </h3>
              </Link>
              <div className="flex items-center gap-6 mb-8 text-on-surface-variant">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-label">{course.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span className="text-xs font-label">{course.students}</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-outline-variant/30">
                <span className="font-headline text-2xl text-secondary">{course.price}</span>
                <Link
                  to={`/courses/${course.id}`}
                  className="px-6 py-2 bg-on-surface text-white text-[10px] font-label uppercase tracking-widest rounded-lg hover:bg-secondary transition-colors"
                >
                  Ver Curso
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
