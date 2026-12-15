import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useAuth } from "@/lib/AuthContext";
import { base44 } from "@/api/base44Client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import AdminImageUpload from "../components/home/AdminImageUpload";

export default function WaterWars() {
  const { user, isAuthenticated } = useAuth();
  const isAdmin = isAuthenticated && user?.role === "admin";
  const queryClient = useQueryClient();
  const { data: records = [] } = useQuery({ queryKey: ["homeContent"], queryFn: () => base44.entities.HomeContent.list() });
  const getHomeImg = (key, fallback) => records.find(r => r.key === key)?.image_url || fallback;
  const setHomeImg = async (key, url) => {
    const existing = records.find(r => r.key === key);
    if (existing) await base44.entities.HomeContent.update(existing.id, { image_url: url });
    else await base44.entities.HomeContent.create({ key, image_url: url });
    queryClient.invalidateQueries({ queryKey: ["homeContent"] });
  };
  return (
    <main className="pt-12 min-h-screen bg-black">
      <section className="py-24 px-6 sm:px-12 bg-black" id="water-shortages">

          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16">

              <h2 className="text-5xl font-bold mb-6 text-white">
                The Water Wars Have Begun
              </h2>
              <p className="text-xl text-white/60 max-w-3xl mx-auto">
                With water we conquered the desert. But there are no more untapped rivers. The struggle has just begun.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  key: "shortage_1",
                  defaultImg: "https://images.unsplash.com/photo-1515339760107-1952b7a08454?w=800&h=600&fit=crop",
                  alt: "Tamed rivers",
                  title: "We Tamed Mighty Rivers",
                  body: "We dammed the Colorado, Nile, and Yangtze—bending nature's power to feed our cities."
                },
                {
                   key: "shortage_2",
                   defaultImg: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
                   alt: "Water brought to desert",
                   title: "We Watered The Desert",
                   body: "Aqueducts and canals stretched hundreds of miles. We moved water to where nature never intended—turning wasteland into farmland."
                },
                {
                   key: "shortage_3",
                   defaultImg: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop",
                   alt: "Desert farms feeding millions",
                   title: "We Fed Millions From Sand",
                   body: "Imperial Valley, the Negev, the Arabian Peninsula—deserts bloomed, harvests grew, and millions were fed from once-barren land."
                },
                {
                   key: "shortage_4",
                   defaultImg: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=600&fit=crop",
                   alt: "Cities in the desert",
                   title: "And Built Cities From Nothing",
                   body: "Las Vegas, Phoenix, Dubai, Cairo—great civilizations rose in Earth's harshest places, all standing on borrowed water."
                },
                {
                   key: "shortage_5",
                   defaultImg: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
                   alt: "Hoover Dam and drained Colorado River",
                   title: "But Our Rivers Are Dry",
                   body: "Lake Mead has fallen roughly 180 feet since 2000. The Colorado no longer reaches the sea. We spent centuries of water in decades."
                },
                {
                  key: "shortage_6",
                  defaultImg: "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=800&h=600&fit=crop",
                  alt: "Water wars",
                  title: "The Water Wars Have Begun",
                  body: "States sue states. Nations threaten nations. The fights over what's left are already here—and only getting fiercer."
                },
                {
                   key: "shortage_7",
                   defaultImg: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop",
                   alt: "Fallowed farmland",
                   title: "Now Cities Buyout The Farmers",
                   body: "Unable to find more water, cities and investors buy farmland and fallow it permanently. Farmers walk away with a check and no future."
                },
                {
                   key: "shortage_8",
                   defaultImg: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
                   alt: "Rural town decay",
                   title: "Leaving The Towns To Die",
                   body: "When farms go, everything goes—feed stores, equipment dealers, restaurants, jobs. Rural communities collapse into poverty."
                },
                {
                  key: "shortage_9",
                  defaultImg: "https://images.unsplash.com/photo-1569163139599-0f4517e36f51?w=800&h=600&fit=crop",
                  alt: "Salton Sea environmental collapse",
                  title: "As The Land Turns To Dust",
                  body: "The Salton Sea and Owens Lake show the cost: exposed lakebeds become toxic wastelands, leaving public health crises and environmental collapse."
                }
              ].map((card, idx) =>
              <motion.div
                key={card.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: (idx % 3) * 0.1 }}
                className="group">
                <div className="relative h-64 rounded-2xl overflow-hidden mb-4">
                  <AdminImageUpload
                    src={getHomeImg(card.key, card.defaultImg)}
                    alt={card.alt}
                    isAdmin={isAdmin}
                    onUploaded={(url) => setHomeImg(card.key, url)}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                  <div className="absolute top-3 left-3 w-10 h-10 rounded-full bg-amber-500/90 flex items-center justify-center text-black font-bold text-base">
                    {idx + 1}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white">{card.title}</h3>
                <p className="text-white/60 leading-relaxed">{card.body}</p>
              </motion.div>
              )}
            </div>
          </div>
        </section>
      <section className="max-w-4xl mx-auto px-6 pb-24 text-center">
        <h2 className="text-4xl font-bold text-white mb-5">A different future is possible.</h2>
        <p className="text-xl text-white/70 mb-8">What if we could grow more food with less freshwater? Explore the technology and the vision behind E2Eden.</p>
        <Link to="/Technology" className="text-amber-400 font-semibold">Explore the technology →</Link>
      </section>
    </main>
  );
}
