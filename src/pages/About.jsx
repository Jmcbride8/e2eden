import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import TeamCard from "../components/about/TeamCard";
import BrandsTicker from "../components/about/BrandsTicker.jsx";

export default function About() {
  const [isAdmin, setIsAdmin] = useState(false);
  const queryClient = useQueryClient();

  const { data: allMembers = [] } = useQuery({
    queryKey: ['team'],
    queryFn: () => base44.entities.Team.list('sort_order')
  });

  // Hide the former member from About without modifying the stored record.
  const hiddenNames = new Set(['bill bridget', 'william bridget', 'bill bridge', 'william bridge']);
  const visibleMembers = allMembers.filter(m => !hiddenNames.has((m.name || '').trim().toLowerCase().replace(/\s+/g, ' ')));
  const teamMembers = visibleMembers.filter(m => !m.section || m.section === 'Team');
  const partners = visibleMembers.filter(m => m.section === 'Partners');

  useEffect(() => {
    const checkAdmin = async () => {
      const user = await base44.auth.me();
      setIsAdmin(user?.role === 'admin');
    };
    checkAdmin();
  }, []);

  const updateMemberMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.Team.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['team'] })
  });

  const deleteMemberMutation = useMutation({
    mutationFn: (id) => base44.entities.Team.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['team'] })
  });

  const createMemberMutation = useMutation({
    mutationFn: (data) => base44.entities.Team.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['team'] })
  });

  const handleAddMember = () => {
    createMemberMutation.mutate({
      name: "New Team Member",
      role: "Role",
      label: "Team Member",
      section: "Team",
      bio: "Bio",
      sort_order: allMembers.length
    });
  };

  const handleAddPartner = () => {
    createMemberMutation.mutate({
      name: "New Partner",
      role: "Organization",
      label: "Partner",
      section: "Partners",
      bio: "Bio",
      sort_order: allMembers.length
    });
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="pt-32 pb-24 px-6 sm:px-12 bg-black">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl font-bold text-white mb-6">
              About E2Eden
            </h1>
            <p className="text-xl text-white/70 leading-relaxed max-w-2xl">
              We bring the spirit of Silicon Valley innovation to one of civilization’s oldest challenges: making water and food abundant.
            </p>
          </motion.div>
        </div>
      </div>

      <section className="px-6 sm:px-12 py-16 bg-black">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          {[
            ["Why water?", "Water built civilizations. Scarcity now pits farms, cities and ecosystems against one another. We believe ingenuity can change that equation."],
            ["Why now?", "Decades of saltwater greenhouse innovation offer a foundation for a new approach to open-field farming. Advances in sensing and engineering open new possibilities for testing and scaling it."],
            ["Why us?", "Our roots in technology and engineering shape our approach: challenge assumptions, test ideas in the field and build solutions that make economic sense."]
          ].map(([title, body]) => (
            <div key={title} className="border-t border-amber-400/50 pt-6">
              <h2 className="text-2xl font-bold text-white mb-4">{title}</h2>
              <p className="text-white/70 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team Members Section */}
      <section className="px-6 sm:px-12 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-3xl font-bold text-white"
            >
              Our Team
            </motion.h2>
            {isAdmin && (
              <Button onClick={handleAddMember} className="bg-amber-500 hover:bg-amber-600">
                <Plus className="w-4 h-4 mr-2" />
                Add Member
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, idx) => (
              <TeamCard
                key={member.id}
                member={member}
                isAdmin={isAdmin}
                onMemberUpdate={(id, data) => updateMemberMutation.mutate({ id, data })}
                onDelete={(id) => deleteMemberMutation.mutate(id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="px-6 sm:px-12 py-16 bg-black">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-3xl font-bold text-white"
            >
              Partners
            </motion.h2>
            {isAdmin && (
              <Button onClick={handleAddPartner} className="bg-amber-500 hover:bg-amber-600">
                <Plus className="w-4 h-4 mr-2" />
                Add Partner
              </Button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {partners.map((member) => (
              <TeamCard
                key={member.id}
                member={member}
                isAdmin={isAdmin}
                onMemberUpdate={(id, data) => updateMemberMutation.mutate({ id, data })}
                onDelete={(id) => deleteMemberMutation.mutate(id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Brands Ticker Section */}
      <section className="py-12 px-6 sm:px-12 bg-black">
        <div className="max-w-6xl mx-auto">
          <BrandsTicker isAdmin={isAdmin} />
        </div>
      </section>
    </div>
  );
}