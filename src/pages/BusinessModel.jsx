import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import AdminImageUpload from "../components/home/AdminImageUpload";
import { useQueryClient } from "@tanstack/react-query";
import SeawaterGreenhouseSection from "../components/home/SeawaterGreenhouseSection";

export default function BusinessModel() {
  const [isAdmin, setIsAdmin] = useState(false);
  const queryClient = useQueryClient();

  const { data: homeContentRecords = [] } = useQuery({
    queryKey: ['homeContent'],
    queryFn: () => base44.entities.HomeContent.list()
  });

  const homeContentMap = React.useMemo(() => {
    const map = {};
    homeContentRecords.forEach((r) => {map[r.key] = r;});
    return map;
  }, [homeContentRecords]);

  const getHomeImg = (key, fallback) => homeContentMap[key]?.image_url || fallback;

  const setHomeImg = async (key, url) => {
    const existing = homeContentMap[key];
    if (existing) {
      await base44.entities.HomeContent.update(existing.id, { image_url: url });
    } else {
      await base44.entities.HomeContent.create({ key, image_url: url });
    }
    queryClient.invalidateQueries({ queryKey: ['homeContent'] });
  };

  React.useEffect(() => {
    base44.auth.me().then((user) => setIsAdmin(user?.role === 'admin'));
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto px-6 sm:px-12 pt-32 pb-24">

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16">

          <div className="flex items-center gap-4 mb-6 justify-center">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest">Business Model Innovation</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-6">Make Money to Make a Difference</h1>
          <p className="text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Our proposed business model seeks to align profit with purpose by monetizing independently verified water conservation, if technically, legally and commercially viable.
          </p>
        </motion.div>

        {/* Our Strategic Approach */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24">

          <div className="grid md:grid-cols-2 gap-8">
            {[
            {
              key: "approach_covers",
              title: "Removing the Covers",
              subtitle: "Open-Air Cooling Walls",
              body: "The USA grows mechanized field crops that require heavy equipment and large spaces. Traditional greenhouse covers would block machinery and reduce efficiency. We propose to evaluate open-air saltwater cooling walls designed to accommodate mechanized American agriculture; their climate benefits and economics remain to be validated in U.S. fields.",
              defaultImg: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=400&fit=crop"
            },
            {
              key: "approach_brines",
              title: "Underground Brines",
              subtitle: "A Cheaper Cooling Input",
              body: "Large volumes of brackish groundwater sit beneath the Southwest — mineral-rich water unsuitable for drinking or irrigation without treatment. Where a suitable supply exists, saline water could be a lower-cost cooling input, subject to access rights, competing uses, pumping and salt-management costs. Availability varies by location, which is one of the first things our field program assesses.",
              defaultImg: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop"
            },
            {
              key: "approach_profit",
              title: "Built for Profit",
              subtitle: "Water as Revenue",
              body: "The long-term business model is built on water saved rather than crop margin. That depends on a district or market recognizing independently verified savings — which is why measurement sits at the center of our research, not at the end of it. No conservation payment, credit or water sale is assumed until the savings are demonstrated and a buyer agrees to pay for them.",
              defaultImg: "https://images.unsplash.com/photo-1460925895917-afdab36c3a3f?w=600&h=400&fit=crop"
            },
            {
              key: "approach_capital",
              title: "Capital Markets Access",
              subtitle: "Silicon Valley Velocity",
              body: "We intend to pursue venture and other appropriate funding to support staged research, pilot validation and eventual commercialization. Capital availability and deployment timelines are not assured.",
              defaultImg: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop"
            }].
            map((card, idx) =>
            <motion.div
              key={card.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] hover:border-white/20 transition-all duration-300 group flex flex-col">

                <div className="relative h-48 overflow-hidden">
                  <AdminImageUpload
                  src={getHomeImg(card.key, card.defaultImg)}
                  alt={card.title}
                  isAdmin={isAdmin}
                  onUploaded={(url) => setHomeImg(card.key, url)}
                  className="w-full h-full"
                  imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />
                </div>
                <div className="flex-1 p-6 flex flex-col">
                  <div className="mb-4">
                    <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest mb-1">{card.subtitle}</p>
                    <h3 className="text-2xl font-bold text-white">{card.title}</h3>
                  </div>
                  <p className="text-white/70 leading-relaxed flex-1">{card.body}</p>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        <SeawaterGreenhouseSection />


      </div>
    </div>);
}