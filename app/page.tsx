import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  Database,
  Cloud,
  Settings,
  Briefcase,
  GraduationCap,
  Award,
  Phone,
  MapPin,
} from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="font-bold text-xl text-primary">BA</div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#experience" className="text-muted-foreground hover:text-foreground transition-colors">
              Experience
            </a>
            <a href="#education" className="text-muted-foreground hover:text-foreground transition-colors">
              Education
            </a>
            <a href="#projects" className="text-muted-foreground hover:text-foreground transition-colors">
              Projects
            </a>
            <a href="#skills" className="text-muted-foreground hover:text-foreground transition-colors">
              Skills
            </a>
            <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </div>
          <Button variant="outline" size="sm">
            Download Resume
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="mb-6">
                <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">
                  Bilal Ajaha – <span className="text-primary">Software Developer</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-4 text-pretty">
                  Building Tomorrow's Digital Solutions Today
                </p>
                <p className="text-base md:text-lg text-muted-foreground mb-6 text-pretty">
                  Full-Stack Developer | 3+ Years Experience | Python, Java, JavaScript, Cloud, DevOps
                </p>
                <p className="text-muted-foreground mb-8 max-w-2xl text-pretty">
                  Passionate about creating scalable web applications and cloud solutions. I specialize in full-stack
                  development with expertise in modern frameworks, backend systems, and DevOps practices that drive
                  business growth.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  View My Work
                </Button>
                <Button variant="outline" size="lg">
                  Contact Me
                </Button>
              </div>
            </div>
            <div className="flex-shrink-0">
              <Avatar className="w-64 h-64 md:w-80 md:h-80 border-4 border-primary/20">
                <AvatarImage src="/professional-software-developer-headshot.jpg" alt="Bilal Ajaha" />
                <AvatarFallback className="text-4xl font-bold bg-primary/10 text-primary">BA</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">About Me</h2>

          <Card className="p-8 hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left Column - Text Content */}
                <div className="space-y-6">
                  <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                    Software Developer with 3+ years of experience building scalable applications, skilled in backend
                    (Python, Java, PHP, Django, Spring Boot, Laravel) and frontend (React, Next.js). Experienced in
                    RESTful APIs, microservices, Docker, Kubernetes, AWS, and application security.
                  </p>

                  <p className="text-muted-foreground leading-relaxed text-pretty">
                    My journey in software development has been driven by a passion for creating efficient, scalable
                    solutions that solve real-world problems. I thrive in collaborative environments and enjoy the
                    challenge of learning new technologies to deliver exceptional results.
                  </p>

                  <div className="pt-4">
                    <Button size="lg" className="bg-primary hover:bg-primary/90">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      Download CV
                    </Button>
                  </div>
                </div>

                {/* Right Column - Profile Image */}
                <div className="flex justify-center lg:justify-end">
                  <div className="relative">
                    <div className="w-80 h-80 rounded-2xl overflow-hidden border-4 border-primary/20 shadow-xl">
                      <img
                        src="/professional-software-developer-working-at-compute.jpg"
                        alt="Bilal Ajaha - Software Developer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Decorative elements */}
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
                    <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-secondary/10 rounded-full blur-xl"></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Skills Cards - keeping the existing ones below */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0 text-center">
                <div className="flex flex-col items-center text-center">
                  <Code className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Frontend Development</h3>
                  <p className="text-sm text-muted-foreground">
                    Modern React, TypeScript, and responsive design with attention to user experience
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0 text-center">
                <div className="flex flex-col items-center text-center">
                  <Database className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Backend Systems</h3>
                  <p className="text-sm text-muted-foreground">
                    Scalable APIs, database design, and server-side architecture using Python and Java
                  </p>
                </div>
              </CardContent>
            </Card>
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0 text-center">
                <div className="flex flex-col items-center text-center">
                  <Cloud className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Cloud & DevOps</h3>
                  <p className="text-sm text-muted-foreground">
                    AWS, Docker, CI/CD pipelines, and infrastructure automation for reliable deployments
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Work Experience Section */}
      <section id="experience" className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Work Experience</h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 md:-translate-x-0.5 top-0 bottom-0 w-0.5 bg-border"></div>

            <div className="space-y-12">
              {/* Backend Engineer @ Actizzon */}
              <div className="relative flex items-center">
                {/* Timeline Circle */}
                <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg z-10"></div>

                {/* Content Card */}
                <div className="ml-16 md:ml-0 md:w-1/2 md:pr-8">
                  <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3 mb-3">
                        <Briefcase className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <h3 className="font-bold text-lg text-primary">Actizzon</h3>
                          <p className="text-sm text-muted-foreground">Remote</p>
                        </div>
                      </div>
                      <div className="mb-4">
                        <h4 className="font-semibold text-foreground">Backend Engineer</h4>
                        <p className="text-sm text-muted-foreground">Feb 2025 – Present</p>
                      </div>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        <li>• Developing scalable backend services using modern frameworks</li>
                        <li>• Implementing microservices architecture for improved system reliability</li>
                        <li>• Optimizing database performance and API response times</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Full-Stack Developer @ Bahri.ma */}
              <div className="relative flex items-center">
                <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg z-10"></div>

                <div className="ml-16 md:ml-0 md:w-1/2 md:ml-auto md:pl-8">
                  <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3 mb-3">
                        <Briefcase className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <h3 className="font-bold text-lg text-primary">Bahri.ma</h3>
                          <p className="text-sm text-muted-foreground">Morocco</p>
                        </div>
                      </div>
                      <div className="mb-4">
                        <h4 className="font-semibold text-foreground">Full-Stack Developer</h4>
                        <p className="text-sm text-muted-foreground">Sep 2024 – Feb 2025</p>
                      </div>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        <li>• Built responsive web applications using React and Next.js</li>
                        <li>• Developed RESTful APIs with Django and integrated payment systems</li>
                        <li>• Collaborated with design team to implement pixel-perfect UI components</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* WordPress Developer @ Nemo Diving Center */}
              <div className="relative flex items-center">
                <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg z-10"></div>

                <div className="ml-16 md:ml-0 md:w-1/2 md:pr-8">
                  <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3 mb-3">
                        <Briefcase className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <h3 className="font-bold text-lg text-primary">Nemo Diving Center</h3>
                          <p className="text-sm text-muted-foreground">Egypt</p>
                        </div>
                      </div>
                      <div className="mb-4">
                        <h4 className="font-semibold text-foreground">WordPress Developer</h4>
                        <p className="text-sm text-muted-foreground">Jun 2023 – Sep 2024</p>
                      </div>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        <li>• Developed custom WordPress themes and plugins for diving center website</li>
                        <li>• Implemented booking system with payment integration and email notifications</li>
                        <li>• Optimized website performance and improved SEO rankings by 40%</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Full-Stack Developer Intern @ Tayssir Visa */}
              <div className="relative flex items-center">
                <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg z-10"></div>

                <div className="ml-16 md:ml-0 md:w-1/2 md:ml-auto md:pl-8">
                  <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-3 mb-3">
                        <Briefcase className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                          <h3 className="font-bold text-lg text-primary">Tayssir Visa</h3>
                          <p className="text-sm text-muted-foreground">Morocco</p>
                        </div>
                      </div>
                      <div className="mb-4">
                        <h4 className="font-semibold text-foreground">Full-Stack Developer Intern</h4>
                        <p className="text-sm text-muted-foreground">May 2022 – Jul 2022</p>
                      </div>
                      <ul className="text-sm text-muted-foreground space-y-2">
                        <li>• Assisted in developing visa application management system</li>
                        <li>• Created responsive frontend components using HTML, CSS, and JavaScript</li>
                        <li>• Gained experience with database design and backend API development</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Certifications Section */}
      <section id="education" className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Education & Certifications</h2>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education Column */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <GraduationCap className="w-8 h-8 text-primary" />
                <h3 className="text-2xl font-bold text-primary">Education</h3>
              </div>

              <div className="space-y-6">
                {/* BSc. Management */}
                <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-lg text-foreground">BSc. Management</h4>
                        <p className="text-muted-foreground">Abdelmalek Essaâdi University</p>
                      </div>
                      <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">2020–2023</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Comprehensive business management education with focus on strategic planning, operations, and
                      leadership principles.
                    </p>
                  </CardContent>
                </Card>

                {/* Associate Degree */}
                <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-lg text-foreground">Associate Degree – Full-Stack Developer</h4>
                        <p className="text-muted-foreground">OFPPT</p>
                      </div>
                      <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">2023–2025</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Specialized technical training in full-stack web development, covering modern frameworks,
                      databases, and deployment practices.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Certifications Column */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <Award className="w-8 h-8 text-primary" />
                <h3 className="text-2xl font-bold text-primary">Certifications</h3>
              </div>

              <div className="space-y-6">
                {/* ALX Certifications */}
                <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-lg text-foreground">ALX</h4>
                        <p className="text-muted-foreground">African Leadership Network</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Software Engineering</span>
                        <span className="text-xs text-muted-foreground">13 months</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">AI for Developers</span>
                        <span className="text-xs text-muted-foreground">1 month</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* AWS Certifications */}
                <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-lg text-foreground">AWS</h4>
                        <p className="text-muted-foreground">Amazon Web Services</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm font-medium">AI Practitioner</div>
                      <div className="text-sm font-medium">Cloud Computing</div>
                    </div>
                  </CardContent>
                </Card>

                {/* CISCO Certifications */}
                <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-lg text-foreground">CISCO</h4>
                        <p className="text-muted-foreground">Cisco Networking Academy</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Python Essentials 1</span>
                        <span className="text-xs text-muted-foreground">1 month</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Python Essentials 2</span>
                        <span className="text-xs text-muted-foreground">1 month</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* FreeCodeCamp Certifications */}
                <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-bold text-lg text-foreground">FreeCodeCamp</h4>
                        <p className="text-muted-foreground">Online Learning Platform</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Scientific Computing with Python</div>
                      <div className="text-sm font-medium">JavaScript Algorithms and Data Structures</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Technical Skills</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Programming Languages Card */}
            <Card className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-0">
                <div className="flex flex-col items-center text-center">
                  <Code className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-4">Programming</h3>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Badge variant="secondary" className="text-xs">
                      Python
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Java
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      PHP
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      JavaScript
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      TypeScript
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Frameworks Card */}
            <Card className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-0">
                <div className="flex flex-col items-center text-center">
                  <Settings className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-4">Frameworks</h3>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Badge variant="secondary" className="text-xs">
                      React
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Next.js
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Django
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Laravel
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Spring Boot
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Databases Card */}
            <Card className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-0">
                <div className="flex flex-col items-center text-center">
                  <Database className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-4">Databases</h3>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Badge variant="secondary" className="text-xs">
                      PostgreSQL
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      MySQL
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      MongoDB
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* DevOps & Cloud Card */}
            <Card className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardContent className="p-0">
                <div className="flex flex-col items-center text-center">
                  <Cloud className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-4">DevOps & Cloud</h3>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Badge variant="secondary" className="text-xs">
                      Docker
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      Kubernetes
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      AWS
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Other Technologies Card - spans remaining space on larger screens */}
            <Card className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 md:col-span-2 lg:col-span-1 xl:col-span-2">
              <CardContent className="p-0">
                <div className="flex flex-col items-center text-center">
                  <ExternalLink className="w-12 h-12 text-primary mb-4" />
                  <h3 className="font-semibold text-lg mb-4">Other</h3>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Badge variant="secondary" className="text-xs">
                      REST APIs
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      GraphQL
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      OAuth2
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      JWT
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Bahri.ma Project */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02]">
              <CardContent className="p-6">
                <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg mb-4 flex items-center justify-center">
                  <Database className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-primary">Bahri.ma</h3>
                <p className="text-sm text-muted-foreground mb-4 text-pretty">
                  Multi-vendor maritime marketplace connecting buyers and sellers in the maritime industry with advanced
                  search and filtering capabilities.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="text-xs">
                    Django
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Flask
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    React
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Next.js
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    PostgreSQL
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </Button>
                  <Button size="sm" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Site
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Actizzon Project */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02]">
              <CardContent className="p-6">
                <div className="aspect-video bg-gradient-to-br from-emerald-500/20 to-green-500/20 rounded-lg mb-4 flex items-center justify-center">
                  <Settings className="w-12 h-12 text-emerald-600" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-primary">Actizzon</h3>
                <p className="text-sm text-muted-foreground mb-4 text-pretty">
                  Backend engineering solutions with microservices architecture, focusing on scalable APIs and system
                  optimization.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="text-xs">
                    Java
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Spring Boot
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Laravel
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    MySQL
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Docker
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </Button>
                  <Button size="sm" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Site
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Nemo Diving Center Project */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02]">
              <CardContent className="p-6">
                <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-lg mb-4 flex items-center justify-center">
                  <Cloud className="w-12 h-12 text-purple-600" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-primary">Nemo Diving Center</h3>
                <p className="text-sm text-muted-foreground mb-4 text-pretty">
                  WordPress platform with integrated blog, e-commerce store, and diving course reservation system with
                  payment processing.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="text-xs">
                    WordPress
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    PHP
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    MySQL
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    WooCommerce
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    JavaScript
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </Button>
                  <Button size="sm" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Site
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Airbnb Clone Project */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02]">
              <CardContent className="p-6">
                <div className="aspect-video bg-gradient-to-br from-rose-500/20 to-pink-500/20 rounded-lg mb-4 flex items-center justify-center">
                  <Code className="w-12 h-12 text-rose-600" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-primary">Airbnb Clone</h3>
                <p className="text-sm text-muted-foreground mb-4 text-pretty">
                  Full-stack rental platform with user authentication, property listings, booking system, and responsive
                  design.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="text-xs">
                    Flask
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Python
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    HTML
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    CSS
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    SQLite
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </Button>
                  <Button size="sm" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Locksmith Project */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02]">
              <CardContent className="p-6">
                <div className="aspect-video bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-lg mb-4 flex items-center justify-center">
                  <Settings className="w-12 h-12 text-amber-600" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-primary">Locksmith</h3>
                <p className="text-sm text-muted-foreground mb-4 text-pretty">
                  Secure password manager application with encryption, user authentication, and intuitive JavaScript
                  interface for managing credentials.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="text-xs">
                    Flask
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Python
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    JavaScript
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    SQLite
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Encryption
                  </Badge>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </Button>
                  <Button size="sm" className="flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Get In Touch</h2>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column - Contact Form */}
            <div>
              <Card className="p-8 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <h3 className="text-2xl font-bold mb-6 text-primary">Send Me a Message</h3>
                  <form className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        Name *
                      </label>
                      <Input id="name" type="text" placeholder="Your full name" required className="w-full" />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        Email *
                      </label>
                      <Input id="email" type="email" placeholder="your.email@example.com" required className="w-full" />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">
                        Message *
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Tell me about your project or how I can help you..."
                        required
                        className="w-full min-h-[120px] resize-none"
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Contact Info & Map */}
            <div className="space-y-8">
              {/* Contact Info Buttons */}
              <div>
                <h3 className="text-2xl font-bold mb-6 text-primary">Contact Information</h3>
                <div className="space-y-4">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full justify-start h-auto p-4 hover:bg-primary/5 hover:border-primary/20 bg-transparent"
                    asChild
                  >
                    <a href="mailto:bilal.ajaha@example.com">
                      <Mail className="w-5 h-5 mr-3 text-primary" />
                      <div className="text-left">
                        <div className="font-medium">Email</div>
                        <div className="text-sm text-muted-foreground">bilal.ajaha@example.com</div>
                      </div>
                    </a>
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full justify-start h-auto p-4 hover:bg-primary/5 hover:border-primary/20 bg-transparent"
                    asChild
                  >
                    <a href="tel:+212123456789">
                      <Phone className="w-5 h-5 mr-3 text-primary" />
                      <div className="text-left">
                        <div className="font-medium">Phone</div>
                        <div className="text-sm text-muted-foreground">+212 123 456 789</div>
                      </div>
                    </a>
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full justify-start h-auto p-4 hover:bg-primary/5 hover:border-primary/20 bg-transparent"
                    asChild
                  >
                    <a href="https://linkedin.com/in/bilal-ajaha" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-5 h-5 mr-3 text-primary" />
                      <div className="text-left">
                        <div className="font-medium">LinkedIn</div>
                        <div className="text-sm text-muted-foreground">linkedin.com/in/bilal-ajaha</div>
                      </div>
                    </a>
                  </Button>
                </div>
              </div>

              {/* Map Placeholder */}
              <div>
                <h3 className="text-2xl font-bold mb-6 text-primary">Location</h3>
                <Card className="overflow-hidden">
                  <CardContent className="p-0">
                    <div className="h-64 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center border-2 border-dashed border-primary/20 rounded-lg">
                      <div className="text-center">
                        <MapPin className="w-12 h-12 text-primary mx-auto mb-3" />
                        <div className="font-semibold text-lg text-primary">Map</div>
                        <div className="text-muted-foreground">Tétouan, Morocco</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-muted-foreground">© 2025 Bilal Ajaha</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
