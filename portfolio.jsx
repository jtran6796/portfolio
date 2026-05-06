import React, { useState } from 'react';
import { Code2, ExternalLink, Github, Linkedin, Mail, Terminal } from 'lucide-react';

const Portfolio = () => {
  const [hoveredProject, setHoveredProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "AI for medical outcomes",
      description: "Predictive model for bariatric surgery outcomes. Analyzes patient data to forecast weight loss and complications, aiding clinical decision-making.",
      tech: ["Python, TensorFlow", "React", "Node.js", "AWS SageMaker"],
      github: "https://github.com/AI-for-Bariatric-Surgery",
      live: "https://main.d2sy36baf4r40v.amplifyapp.com/",
      impact: "",
      year: "2025"
    },
    {
      id: 2,
      title: "Wattareyoudoing",
      description: "Energy consumption prediction tool for households and businesses. Provides actionable insights to reduce carbon footprint and save costs.",
      tech: ["Python", "Streamlit", "Pandas", "Scikit-learn"],
      github: "https://github.com/jtran6796/Efficient-Energy",
      live: "https://wattareyoudoin.streamlit.app",
      impact: "",
      year: "2024"
    },
    {
      id: 3,
      title: "Accountability",
      description: "Expense tracker with real-time insights and budgeting tools. Helps users manage finances effectively and make informed spending decisions.",
      tech: ["Typescript", "React", "Node.js", "MongoDB, Express"],
      github: "https://github.com/tranpham9/expense-tracker",
      live: null,
      impact: "",
      year: "2024"
    },
    {
      id: 4,
      title: "Learnly",
      description: "AI-powered learning platform that generates personalized quizzes and flashcards from user-provided content. Enhances retention and understanding through active recall techniques.",
      tech: ["Python, Node.js", "FastAPI, Express", "PostgreSQL"],
      github: "https://github.com/jtran6796/learnly",
      live: "",
      impact: "",
      year: "2026"
    }
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0a',
      color: '#ffffff',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Grid */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px)
        `,
        backgroundSize: '50px 50px',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      {/* Accent Shapes */}
      <div style={{
        position: 'fixed',
        top: '10%',
        right: '-100px',
        width: '400px',
        height: '400px',
        background: 'linear-gradient(135deg, #ff3366 0%, #ff6633 100%)',
        opacity: 0.15,
        filter: 'blur(100px)',
        borderRadius: '50%',
        animation: 'pulse 8s ease-in-out infinite',
        zIndex: 0
      }} />

      <div style={{
        position: 'fixed',
        bottom: '20%',
        left: '-150px',
        width: '500px',
        height: '500px',
        background: 'linear-gradient(135deg, #3366ff 0%, #6633ff 100%)',
        opacity: 0.1,
        filter: 'blur(120px)',
        borderRadius: '50%',
        animation: 'pulse 10s ease-in-out infinite 2s',
        zIndex: 0
      }} />

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.15; }
          50% { transform: scale(1.1); opacity: 0.2; }
        }
        
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }

        .project-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .project-card:hover {
          transform: translateX(10px);
        }

        .tech-tag {
          transition: all 0.2s ease;
        }

        .tech-tag:hover {
          transform: translateY(-2px);
          background: rgba(255, 255, 255, 0.15) !important;
        }

        .link-button {
          transition: all 0.2s ease;
        }

        .link-button:hover {
          transform: translateX(5px);
        }
      `}</style>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1400px', margin: '0 auto', padding: '0 40px' }}>
        {/* Header */}
        <header style={{
          padding: '80px 0 40px',
          animation: 'slideUp 0.8s ease-out',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
            <Terminal size={32} style={{ color: '#ff3366' }} />
            <h1 style={{
              fontSize: '72px',
              fontWeight: 900,
              margin: 0,
              letterSpacing: '-0.04em',
              background: 'linear-gradient(135deg, #ffffff 0%, #999999 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1
            }}>
              John Tran
            </h1>
          </div>
          
          <div style={{
            fontSize: '20px',
            color: '#999999',
            fontWeight: 400,
            marginBottom: '32px',
            maxWidth: '600px',
            lineHeight: 1.6
          }}>
            Full-stack developer building scalable systems and delightful experiences. 
            Specialized in distributed systems, real-time applications, and developer tools.
          </div>

          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
            {[
              { icon: Github, label: 'github.com/jtran6796', href: '#' },
              { icon: Linkedin, label: 'linkedin.com/in/jdevtran', href: '#' },
              { icon: Mail, label: 'jdevtran@gmail.com', href: 'mailto:jdevtran@gmail.com' }
            ].map((link, i) => (
              <a
                key={i}
                href={link.href}
                className="link-button"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#ffffff',
                  textDecoration: 'none',
                  fontSize: '14px',
                  padding: '8px 0',
                  borderBottom: '2px solid transparent'
                }}
              >
                <link.icon size={18} />
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </header>

        {/* Projects Grid */}
        <section style={{ padding: '80px 0' }}>
          <div style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '24px',
            marginBottom: '60px',
            animation: 'slideUp 0.8s ease-out 0.2s backwards'
          }}>
            <h2 style={{
              fontSize: '56px',
              fontWeight: 900,
              margin: 0,
              letterSpacing: '-0.03em'
            }}>
              Featured Work
            </h2>
            <div style={{
              fontSize: '16px',
              color: '#666666',
              fontFamily: 'monospace',
              padding: '4px 12px',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '4px'
            }}>
              {projects.length} PROJECTS
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="project-card"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject(null)}
                style={{
                  background: hoveredProject === project.id 
                    ? 'rgba(255, 255, 255, 0.03)' 
                    : 'rgba(255, 255, 255, 0.01)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  padding: '48px',
                  cursor: 'pointer',
                  animation: `slideUp 0.6s ease-out ${0.3 + index * 0.1}s backwards`,
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Project Number */}
                <div style={{
                  position: 'absolute',
                  top: '48px',
                  right: '48px',
                  fontSize: '120px',
                  fontWeight: 900,
                  color: 'rgba(255, 255, 255, 0.02)',
                  lineHeight: 1,
                  pointerEvents: 'none'
                }}>
                  {String(index + 1).padStart(2, '0')}
                </div>

                <div style={{ display: 'flex', gap: '48px', position: 'relative', zIndex: 1 }}>
                  {/* Left Column */}
                  <div style={{ flex: '0 0 280px' }}>
                    <div style={{
                      fontSize: '12px',
                      color: '#666666',
                      fontFamily: 'monospace',
                      marginBottom: '12px',
                      letterSpacing: '0.1em'
                    }}>
                      {project.year}
                    </div>
                    
                    <h3 style={{
                      fontSize: '32px',
                      fontWeight: 800,
                      margin: '0 0 16px 0',
                      letterSpacing: '-0.02em'
                    }}>
                      {project.title}
                    </h3>

                    <div style={{
                      fontSize: '13px',
                      color: '#ff3366',
                      fontFamily: 'monospace',
                      marginBottom: '24px',
                      padding: '6px 12px',
                      background: 'rgba(255, 51, 102, 0.1)',
                      borderRadius: '4px',
                      display: 'inline-block'
                    }}>
                      {project.impact}
                    </div>
                  </div>

                  {/* Right Column */}
                  <div style={{ flex: 1 }}>
                    <p style={{
                      fontSize: '16px',
                      color: '#cccccc',
                      lineHeight: 1.7,
                      marginBottom: '24px'
                    }}>
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '8px',
                      marginBottom: '24px'
                    }}>
                      {project.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="tech-tag"
                          style={{
                            fontSize: '12px',
                            color: '#ffffff',
                            fontFamily: 'monospace',
                            padding: '6px 12px',
                            background: 'rgba(255, 255, 255, 0.08)',
                            border: '1px solid rgba(255, 255, 255, 0.15)',
                            borderRadius: '4px',
                            fontWeight: 500
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div style={{ display: 'flex', gap: '24px' }}>
                      <a
                        href={project.github}
                        className="link-button"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          color: '#ffffff',
                          textDecoration: 'none',
                          fontSize: '14px',
                          fontWeight: 600
                        }}
                      >
                        <Github size={16} />
                        <span>Source Code</span>
                      </a>
                      {project.live && (
                        <a
                          href={project.live}
                          className="link-button"
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            color: '#ff3366',
                            textDecoration: 'none',
                            fontSize: '14px',
                            fontWeight: 600
                          }}
                        >
                          <ExternalLink size={16} />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer style={{
          padding: '60px 0',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          textAlign: 'center'
        }}>
          <div style={{
            fontSize: '14px',
            color: '#666666',
            fontFamily: 'monospace'
          }}>
            © 2024 • Built with React & passion • Open to opportunities
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Portfolio;
