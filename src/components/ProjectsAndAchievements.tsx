import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Github, ExternalLink } from 'lucide-react';

export interface ProjectItem {
  id: string;
  name: string;
  shortDescription: string;
  githubUrl: string;
  linkedinUrl?: string;
  images: string[];
  type: 'project' | 'achievement';
  teamName?: string;
}

const initialItems: ProjectItem[] = [
  {
    id: 'quantage-champions',
    name: 'Champions - QuantAdge 1.0',
    shortDescription: "Centre for Mathematical Modeling, Department of Mathematics, University of Colombo | Nov 2026",
    githubUrl: '',
    linkedinUrl: 'https://www.linkedin.com/posts/gmora-solutions_quantadge-champions-teamgmora-activity-7528661298465722368-JCCc?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEdSGlQB-TrKBhmgdsPs-4PsDlrlkEBWhZQ',
    images: ['/achievements/quantage.avif'],
    type: 'achievement',
    teamName: 'Gmora',
  },
  {
    id: 'cipherhunt-champions',
    name: 'Champions - CipherHunt\'26',
    shortDescription: "ISACA Student Group, University of Kelaniya | Nov 2026",
    githubUrl: '',
    linkedinUrl: 'https://www.linkedin.com/posts/gmora-solutions_teamgmora-cipherhunt26-champions-activity-7531971466582667264-oHSi?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEdSGlQB-TrKBhmgdsPs-4PsDlrlkEBWhZQ',
    images: ['/achievements/cipherhunt.avif'],
    type: 'achievement',
    teamName: 'Gmora',
  },
  {
    id: 'ai-challenge-champions',
    name: 'Champions - AI Challenge Sri Lanka',
    shortDescription: "IEEE Young Professionals Sri Lanka | Aug 2026",
    githubUrl: 'https://github.com/ThanojBuddhima/SuwaPath',
    linkedinUrl: 'https://www.linkedin.com/posts/gmora-solutions_teamgmora-champions-aichallengesrilanka2026-activity-7507018592740294656-Y51n?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEdSGlQB-TrKBhmgdsPs-4PsDlrlkEBWhZQ',
    images: ['/achievements/aichallenge.avif'],
    type: 'achievement',
    teamName: 'Gmora',
  },

  {
    id: 'innovatex-champions',
    name: 'Champions - InnovateX',
    shortDescription: "Zebra Technologies | Oct 2025",
    githubUrl: '',
    linkedinUrl: 'https://www.linkedin.com/posts/gmora-solutions_hackathon-machinelearning-zebratechnologies-activity-7420035180171636736-5tok?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEdSGlQB-TrKBhmgdsPs-4PsDlrlkEBWhZQ',
    images: ['/achievements/innovatex.avif'],
    type: 'achievement',
    teamName: 'Gmora',
  },
  {
    id: 'octwave-champions',
    name: 'Champions - OctWave 2.0',
    shortDescription: "IEEE Student Branch, University of Moratuwa | Oct 2025",
    githubUrl: '',
    linkedinUrl: 'https://lnkd.in/p/gWG8DM7m',
    images: ['/achievements/octwave.avif'],
    type: 'achievement',
    teamName: 'MetaMind',
  },
  {
    id: 'bitcode-champions',
    name: 'Champions - BitCode v6.0',
    shortDescription: "Rajarata University of Sri Lanka | May 2026",
    githubUrl: '',
    linkedinUrl: 'https://www.linkedin.com/posts/gmora-solutions_teamgmora-champions-hackathon-activity-7464689243378946048-rgy5?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEdSGlQB-TrKBhmgdsPs-4PsDlrlkEBWhZQ',
    images: ['/achievements/bitcode.avif'],
    type: 'achievement',
    teamName: 'Gmora',
  },
  {
    id: 'hackelite-runner-up',
    name: '1st Runner-up - HackElite 2.0',
    shortDescription: "IEEE WIE Student Branch, University of Moratuwa | Sep 2025",
    githubUrl: 'https://github.com/ThanojBuddhima/hacklite.git',
    linkedinUrl: 'https://lnkd.in/p/g4B_MGv6',
    images: ['/achievements/hackelite.avif'],
    type: 'achievement',
    teamName: 'MetaMind',
  },
  {
    id: 'algoarena-runners-up',
    name: '2nd Runner-up - AlgoArena',
    shortDescription: "Leo Club, University of Sri Jayewardenepura | Jan 2026",
    githubUrl: '',
    linkedinUrl: 'https://www.linkedin.com/posts/gmora-solutions_algoarena2025-leoconnect-teamgmora-activity-7416097343462092800-NS0D?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEdSGlQB-TrKBhmgdsPs-4PsDlrlkEBWhZQ',
    images: ['/achievements/algoarena.avif'],
    type: 'achievement',
    teamName: 'Gmora',
  },
  {
    id: 'codesplash-runners-up',
    name: '2nd Runner-up - CodeSplash',
    shortDescription: "Computer Science Students' Association, University of Kelaniya",
    githubUrl: '',
    linkedinUrl: 'https://www.linkedin.com/posts/gmora-solutions_teamgmora-codesplash-agenticai-activity-7513246898061807617-1YtO?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEdSGlQB-TrKBhmgdsPs-4PsDlrlkEBWhZQ',
    images: ['/achievements/codesplash.avif'],
    type: 'achievement',
    teamName: 'Gmora',
  },
  {
    id: 'cre8x-runners-up',
    name: '1st Runner-up - Cre8X',
    shortDescription: "BCS Student Chapter, Kotelawala Defence University",
    githubUrl: '',
    linkedinUrl: 'https://www.linkedin.com/posts/gmora-solutions_teamgmora-cre8x-uiuxdesign-activity-7517789241242972160-Fgce?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEdSGlQB-TrKBhmgdsPs-4PsDlrlkEBWhZQ',
    images: ['/achievements/cre8x.avif'],
    type: 'achievement',
    teamName: 'Gmora',
  },
  {
    id: 'ignitx-runners-up',
    name: '2nd Runner-up - IgnitX by HUTCH',
    shortDescription: "HUTCH Sri Lanka",
    githubUrl: '',
    linkedinUrl: 'https://www.linkedin.com/posts/gmora-solutions_gmora-ignitex-hutch-activity-7515361267449266176-vMfh?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEdSGlQB-TrKBhmgdsPs-4PsDlrlkEBWhZQ',
    images: ['/achievements/ignitx.avif'],
    type: 'achievement',
    teamName: 'Gmora',
  },
];

export function ProjectsAndAchievements() {
  const [items] = useState<ProjectItem[]>(initialItems);
  const [showAllAchievements, setShowAllAchievements] = useState(false);

  const getInitialVisibilityClass = (index: number) => {
    if (index >= 6) return 'hidden';
    if (index >= 4) return 'hidden lg:flex';
    if (index >= 2) return 'hidden md:flex';
    return '';
  };

  return (
    <section id="projects-achievements" className="py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6 w-full">
        
        <motion.div
          className="text-left mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#FF6B35] text-xs font-bold tracking-widest uppercase mb-2 block">
            Portfolio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight mb-4">
            <span className="text-[#FF6B35]">&gt;</span> Achievements
          </h2>
          <p className="text-muted-foreground max-w-2xl">
            A selection of hackathon wins, projects, and competitions I've participated in.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`group flex flex-col bg-card rounded-none border border-border overflow-hidden hover:border-[#FF6B35]/50 hover:shadow-lg hover:shadow-[#FF6B35]/5 transition-all duration-300 ${
                showAllAchievements ? '' : getInitialVisibilityClass(index)
              }`}
            >
              {/* Image Container */}
              {item.images.length > 0 && (
                <div className="relative h-48 overflow-hidden bg-muted">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              {/* Content Container */}
              <div className="p-6 flex flex-col flex-1 relative">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-[#FF6B35]">
                    {item.teamName && `Team ${item.teamName}`}
                  </span>
                  {item.githubUrl && (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-[#FF6B35] transition-colors mt-2"
                    >
                      <Github size={18} />
                    </a>
                  )}
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-[#FF6B35] transition-colors pr-24">
                  {item.name}
                </h3>
                
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 whitespace-pre-wrap">
                  {item.shortDescription}
                </p>

                {item.linkedinUrl ? (
                  <a
                    href={item.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-fit items-center gap-2 border border-border px-4 py-2 text-sm font-medium text-foreground hover:border-[#FF6B35] hover:text-[#FF6B35] transition-colors"
                  >
                    More details
                    <ExternalLink size={16} />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="mt-5 inline-flex w-fit items-center gap-2 border border-border px-4 py-2 text-sm font-medium text-muted-foreground opacity-60 cursor-not-allowed"
                    title="Add a LinkedIn post URL to enable this link"
                  >
                    More details
                    <ExternalLink size={16} />
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        {items.length > 6 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllAchievements((showAll) => !showAll)}
              aria-expanded={showAllAchievements}
              className="px-8 py-3 bg-transparent border border-foreground text-foreground rounded-none font-medium hover:bg-foreground hover:text-background transition-colors"
            >
              {showAllAchievements ? 'See less' : 'See more Achievements'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
