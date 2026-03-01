import { ArrowUpRight } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
import img from "../../public/project1.png";
import img1 from "../../public/project2.png";
import img2 from "../../public/project3.png";

const projects = [
  {
    title: "Shasthobondho",
    description:
      "A healthcare platform for rural communities featuring mental health support, community health maps, and maternal health tracking with voice-first interface for low-literacy users.",
    image: img,
    tags: ["React", "Node.js", "MongoDB", "Tailwind CSS", "Vite", "Firebase", "Express"],
    link: "https://shastho-bondho.netlify.app/",
    github: "https://github.com/SunjanaPurba/CSE-fest-backend",
  },
{
  "title": "Gamehub",
  "description": "An engaging online library for discovering and supporting game developers. Users can browse indie games, view detailed information, and install the ones they like.",
  "image": img1,
  "tags": ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS", "Vite", "Firebase"],
  "link": "https://gamehub-gamelibrary.netlify.app/",
  "github": "https://github.com/SunjanaPurba/Programminghero-Assignment9"
},
{
  "title": "Garments Order & Production Tracker System",
  "description": "A web-based platform designed to help small and medium-sized garment factories manage their production workflow. It simplifies tracking orders from buyers, manages production stages (cutting, sewing, finishing), monitors inventory, and ensures timely delivery.",
  "image": img2,
  "tags": ["React", "Vite", "Firebase", "MongoDB", "Tailwind CSS", "Node.js"],
  "link": "https://garments-tracker-system-client.onrender.com/",
  "github": "https://github.com/SunjanaPurba/Garments-Tracker-System-Client"
}
];
export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, highlighting practical solutions
            and innovative tools.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="glass rounded-2xl overflow-hidden p-6 flex flex-col justify-between animate-fade-in"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-xl mb-4 aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 mt-auto">
                  <a
                    href={project.link}
                    className="flex-1 text-center py-2 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    className="flex-1 text-center py-2 rounded-xl bg-surface text-muted-foreground font-medium hover:bg-primary/10 transition-all"
                  >
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};