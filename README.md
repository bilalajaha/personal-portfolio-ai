# Personal Portfolio with AI-Enhanced Development

## 🔖 Project Title & Description
**Personal Portfolio**  
I am building a modern, responsive personal portfolio website to showcase my skills, projects, and experience as a full-stack developer.  
The goal is to create a professional online presence that highlights my technical expertise, achievements, and background.  
This project matters because it will serve as both a career tool (job applications, networking) and a demonstration of practical skills in frontend, backend, and AI-driven development.

---

## 🛠️ Tech Stack
- **Languages:** TypeScript, JavaScript, Python  
- **Frontend:** Next.js (React framework), TailwindCSS, ShadCN UI  
- **Backend:** Node.js with Express (for contact form API)  
- **Database (optional):** PostgreSQL (for storing contact form submissions or blog posts)  
- **Hosting/Deployment:** Vercel (for frontend), Render/Heroku (for backend API)  
- **Tools:** GitHub, Cursor IDE, v0, ESLint, Prettier  

---

## 🧠 AI Integration Strategy

### 1. 🧱 Code or Feature Generation
- Use **v0** to generate modern, responsive UI components (hero section, projects grid, contact form).  
- Use **Cursor** to scaffold Next.js routes, layout components, and backend API endpoints.  
- Example Prompt:  
  *“Generate a Next.js portfolio landing page with a hero section, project showcase cards, and contact form, styled with TailwindCSS.”*

### 2. 🧪 Testing Support
- Use **AI to generate unit tests** for utility functions (e.g., form validation).  
- Use **integration tests** for API routes (contact form submission).  
- Example Prompt:  
  *“Write Jest integration tests for the /api/contact endpoint ensuring success and failure cases are handled.”*

### 3. 📡 Schema-Aware or API-Aware Generation
- Provide **database schema** to AI for generating CRUD routes if I decide to add a blog or contact form storage.  
- Example Prompt:  
  *“Based on this schema for blog posts (id, title, content, date), generate Next.js API routes with proper validation and error handling.”*

---

## 🔍 Plan for In-Editor/PR Review Tooling
- **Cursor** will be my main AI assistant inside the IDE.  
- Use it for:  
  - Reviewing pull requests  
  - Writing commit messages  
  - Suggesting refactors and improvements  
  - Explaining complex Next.js or Tailwind code snippets  

---

## 📝 Prompting Strategy
Some prompts I’ll use throughout development:
1. “Generate a responsive Next.js component for a project card with title, description, GitHub link, and live demo button.”  
2. “Write Jest tests for the contact form validation function, checking for empty fields and invalid email format.”  
3. “Suggest SEO best practices for a personal portfolio built with Next.js.”  

---

## 🚀 Roadmap
1. Set up Next.js project & TailwindCSS config  
2. Scaffold pages: Home, Projects, About, Contact  
3. Build reusable UI components with v0  
4. Add backend API route for contact form  
5. Use AI to generate unit & integration tests  
6. Deploy to Vercel (frontend) and Render/Heroku (backend if needed)  
7. Final polish: SEO, responsive design, AI-generated README improvements  


