# Full-Stack Developer Portfolio — Praveen Prakash

A modern, production-grade, full-stack personal portfolio application engineered with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and a high-performance **Java 17 Spring Boot** backend backed by **MongoDB**. Features a private SaaS-style **Admin Dashboard** with JWT authentication and full CRUD capabilities.

---

## 1. Architecture Overview

```mermaid
graph TD
    Client["Client Browser (Next.js 14 App Router)"]
    Admin["Admin Portal (/admin/dashboard)"]
    
    subgraph Frontend ["Frontend Layer (Port 3000)"]
        Client --> Components["React Components & Hooks"]
        Admin --> Dashboard["SaaS Admin Dashboard"]
        Components --> ApiClient["Axios HTTP Interceptor (JWT)"]
        Dashboard --> ApiClient
    end

    subgraph Backend ["Backend Layer (Port 8080)"]
        ApiClient --> SecurityFilter["Spring Security + JWT Filter"]
        SecurityFilter --> Controllers["REST Controllers"]
        Controllers --> Services["Business Service Layer"]
        Services --> Repositories["Spring Data MongoDB Repositories"]
        Services --> Cloudinary["Cloudinary Storage Service"]
    end

    subgraph Database ["Data & Cloud Layer"]
        Repositories --> MongoDB[("MongoDB / MongoDB Atlas")]
        Cloudinary --> CloudStorage[("Cloudinary Asset Cloud")]
    end
```

---

## 2. Personal Information & Seeding

- **Name**: Praveen Prakash
- **Professional Title**: AI Engineer | Full Stack Developer | Software Developer
- **Location**: Hyderabad, India
- **Education**: B.Tech in Computer Science and Engineering (Data Science), Malla Reddy University (Graduated May 2026, 8.7 CGPA)
- **Email**: `ryakalapraveen4@gmail.com`
- **GitHub**: [https://github.com/praveen01-pr](https://github.com/praveen01-pr)
- **LinkedIn**: [https://www.linkedin.com/in/praveenprakash04](https://www.linkedin.com/in/praveenprakash04)

### Seeded Projects:
1. **CaptionAI – AI Image Caption Generator**
   - *Tech*: React, Next.js, Node.js, Vision Transformer (ViT), GPT-2, LoRA, Flickr30k, PyTorch.
   - *Repo*: `https://github.com/praveen01-pr/TridentCaptionAI.git`
2. **PG Made Eazy**
   - *Tech*: React, Spring Boot, Java, MongoDB, REST APIs, JWT.
   - *Repo*: `https://github.com/praveen01-pr/PGMadeEazyyy.git`
3. **Aviation Crash Data Analytics**
   - *Tech*: Python, Pandas, Plotly, Streamlit, Logistic Regression, XGBoost.
4. **YouTube Analytics Dashboard**
   - *Tech*: Python, Pandas, Tableau, KPI Dashboards.

---

## 3. Technology Stack

### Frontend:
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (Dark charcoal `#0a0b0d` + Neon Lime `#ccff00` accent)
- **Icons**: Lucide React
- **HTTP Client**: Axios with Bearer token interceptor
- **Animations**: Framer Motion & CSS keyframe transitions

### Backend:
- **Framework**: Spring Boot 3.2.5
- **Language**: Java 17 LTS
- **Security**: Spring Security 6 with Stateless JWT Filter
- **Authentication**: HMAC-SHA256 JWT (`jjwt 0.12.5`), BCrypt password hashing
- **Data Access**: Spring Data MongoDB
- **Validation**: Jakarta Bean Validation API
- **Build Tool**: Apache Maven (includes Maven Wrapper `mvnw`)

### Database & Storage:
- **Database**: MongoDB 8.0 / MongoDB Atlas
- **File Storage**: Cloudinary (with base64 fallback for local offline development)

---

## 4. Monorepo Project Structure

```
portfolio/
├── frontend/
│   ├── app/
│   │   ├── layout.tsx                # Root layout with SEO and metadata
│   │   ├── page.tsx                  # Dynamic homepage
│   │   ├── about/page.tsx            # Biography and background
│   │   ├── skills/page.tsx           # Categorized skills matrix
│   │   ├── projects/page.tsx         # Projects catalogue with search and filter
│   │   ├── projects/[slug]/page.tsx  # Dynamic project detail page
│   │   ├── experience/page.tsx       # Career milestones timeline
│   │   ├── education/page.tsx        # Academic degrees and coursework
│   │   ├── certifications/page.tsx   # Verified certifications
│   │   ├── contact/page.tsx          # Contact form with rate-limit & bot protection
│   │   ├── admin/login/page.tsx      # Admin authentication portal
│   │   ├── admin/dashboard/page.tsx  # SaaS admin dashboard (Full CRUD)
│   │   ├── globals.css               # Dark theme & neon lime glow utilities
│   │   └── not-found.tsx             # Custom 404 page
│   ├── components/
│   │   ├── Navbar.tsx                # Floating glass navbar with mobile drawer
│   │   ├── Footer.tsx                # Brand footer with social links
│   │   ├── HeroSection.tsx           # Bento grid hero with live status
│   │   ├── FeaturedProjects.tsx      # Project showcase cards
│   │   ├── SkillsGrid.tsx            # Interactive category tabs & skill pills
│   │   ├── ExperienceTimeline.tsx    # Chronological career nodes
│   │   ├── ContactForm.tsx           # Form with anti-spam honeypot
│   │   ├── Toast.tsx                 # Toast alerts
│   │   └── LoadingSkeleton.tsx       # Skeleton loading placeholders
│   ├── services/
│   │   ├── api.ts                    # Axios instance with auth interceptors
│   │   ├── authService.ts            # Authentication state manager
│   │   └── portfolioService.ts       # All backend REST API client calls
│   ├── types/index.ts                # TypeScript data interfaces
│   ├── public/                       # Static assets & Praveen_Prakash_Resume.pdf
│   ├── package.json
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── backend/
│   ├── src/main/java/com/praveen/portfolio/
│   │   ├── config/
│   │   │   ├── SecurityConfig.java         # Spring Security 6 & CORS
│   │   │   ├── CorsConfig.java             # Allowed origins & headers
│   │   │   ├── DataInitializer.java        # DB bootstrapping & seed data
│   │   │   └── CloudinaryConfig.java       # Cloudinary cloud configuration
│   │   ├── controller/
│   │   │   ├── AuthController.java         # POST /api/auth/login
│   │   │   ├── ProfileController.java      # GET/PUT /api/profile
│   │   │   ├── SkillController.java        # Skills CRUD endpoints
│   │   │   ├── ProjectController.java      # Projects CRUD & slug lookup
│   │   │   ├── ExperienceController.java   # Experience CRUD
│   │   │   ├── EducationController.java    # Education CRUD
│   │   │   ├── CertificationController.java# Certifications CRUD
│   │   │   ├── ContactController.java      # POST /api/contact
│   │   │   ├── AdminMessageController.java # Admin message management
│   │   │   ├── AdminFileUploadController.java # Asset uploads
│   │   │   └── AdminDashboardController.java  # Dashboard stats & metrics
│   │   ├── service/                        # Business logic implementations
│   │   ├── repository/                     # Spring Data Mongo Repositories
│   │   ├── model/                          # MongoDB Document entities
│   │   ├── dto/                            # Request/Response payloads
│   │   ├── security/                       # JwtTokenProvider & JwtFilter
│   │   ├── exception/                      # GlobalExceptionHandler
│   │   └── PortfolioApplication.java       # Spring Boot main class
│   ├── src/main/resources/
│   │   └── application.properties          # Environment property bindings
│   ├── pom.xml                             # Maven dependencies
│   ├── mvnw / mvnw.cmd                     # Portable Maven wrapper
│   └── .mvn/
│
├── .env.example                            # Comprehensive environment variables
├── .gitignore                              # Git exclusion rules
└── README.md                               # Project documentation
```

---

## 5. Local Setup & Running Instructions

### Prerequisites
- **Java**: 17 LTS or compatible
- **Node.js**: 18+ (tested on Node 22)
- **MongoDB**: Local MongoDB instance or MongoDB Atlas connection string
- **Maven**: Bundled `mvnw` wrapper included

### Step 1: Clone Repository
```bash
git clone <repository-url>
cd portfolio
```

### Step 2: Configure Environment Variables
Copy `.env.example` to `backend/src/main/resources/application.properties` and `frontend/.env.local`:

```bash
# Frontend
cp frontend/.env.example frontend/.env.local
```

### Step 3: Start MongoDB
Ensure MongoDB is running locally on port `27017` or configure `MONGODB_URI` for MongoDB Atlas.

### Step 4: Run Spring Boot Backend
```bash
cd backend
# On Windows:
.\mvnw.cmd spring-boot:run
# On Linux/macOS:
./mvnw spring-boot:run
```
The backend initializes automatically, bootstraps the database with Praveen's projects, skills, education, experience, and creates the administrator user.
- **Port**: `http://localhost:8080`

### Step 5: Run Next.js Frontend
In a new terminal:
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 6. Default Administrator Credentials

- **Username**: `admin`
- **Email**: `ryakalapraveen4@gmail.com`
- **Password**: `PraveenAdmin2026!`
- **Admin Portal URL**: `http://localhost:3000/admin/login`

*(Credentials are configurable via `ADMIN_USERNAME` and `ADMIN_INITIAL_PASSWORD` environment variables and hashed using BCrypt before storage)*

---

## 7. REST API Documentation

### Public Endpoints:
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/profile` | Returns Praveen's public profile and contact info |
| `GET` | `/api/skills` | Returns list of categorized skills |
| `GET` | `/api/projects` | Returns all projects sorted by date |
| `GET` | `/api/projects/featured` | Returns featured projects for homepage |
| `GET` | `/api/projects/{slug}` | Returns detailed project specification |
| `GET` | `/api/experience` | Returns work experience list |
| `GET` | `/api/education` | Returns educational history |
| `GET` | `/api/certifications` | Returns verified certifications |
| `POST` | `/api/contact` | Submits a contact inquiry (with anti-spam protection) |
| `POST` | `/api/auth/login` | Authenticates administrator and returns JWT token |

### Protected Endpoints (`Authorization: Bearer <JWT>` required):
| Method | Endpoint | Description |
|---|---|---|
| `PUT` | `/api/admin/profile` | Update profile information |
| `POST` | `/api/admin/projects` | Create a new project |
| `PUT` | `/api/admin/projects/{id}` | Update an existing project |
| `DELETE` | `/api/admin/projects/{id}` | Remove a project |
| `POST` | `/api/admin/skills` | Add a new technical skill |
| `PUT` | `/api/admin/skills/{id}` | Update a skill |
| `DELETE` | `/api/admin/skills/{id}` | Remove a skill |
| `POST` | `/api/admin/experience` | Add work experience entry |
| `PUT` | `/api/admin/experience/{id}` | Update work experience |
| `DELETE` | `/api/admin/experience/{id}` | Remove work experience |
| `POST` | `/api/admin/education` | Add education entry |
| `PUT` | `/api/admin/education/{id}` | Update education entry |
| `DELETE` | `/api/admin/education/{id}` | Remove education entry |
| `POST` | `/api/admin/certifications` | Add certification |
| `PUT` | `/api/admin/certifications/{id}` | Update certification |
| `DELETE` | `/api/admin/certifications/{id}` | Remove certification |
| `GET` | `/api/admin/messages` | Retrieve all contact messages |
| `PATCH` | `/api/admin/messages/{id}/read`| Mark message as read |
| `DELETE` | `/api/admin/messages/{id}` | Delete contact message |
| `GET` | `/api/admin/dashboard/stats` | Live SaaS dashboard metrics |
| `POST` | `/api/admin/upload` | Upload image or resume (Cloudinary) |

---

## 8. Deployment Guide

### A. Deploy Frontend on Vercel
1. Push `portfolio` to GitHub.
2. Link your repository to [Vercel](https://vercel.com).
3. Set **Root Directory** to `frontend`.
4. Configure Environment Variables in Vercel:
   - `NEXT_PUBLIC_API_URL`: Your deployed backend URL (e.g. `https://portfolio-backend.onrender.com/api`)
   - `NEXT_PUBLIC_SITE_URL`: Your production frontend domain
5. Click **Deploy**.

### B. Deploy Backend on Render / Railway
1. Create a **Web Service** pointing to your repository with root directory `backend`.
2. Build Command: `./mvnw clean package -DskipTests`
3. Start Command: `java -jar target/portfolio-backend-1.0.0.jar`
4. Set Environment Variables:
   - `MONGODB_URI`: Your MongoDB Atlas cluster connection string
   - `JWT_SECRET`: Random 256-bit hexadecimal or string secret
   - `FRONTEND_ORIGIN`: Your Vercel frontend URL
   - `ADMIN_INITIAL_PASSWORD`: Secure production password

### C. MongoDB Atlas Setup
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a database user with Read/Write access.
3. Whitelist network IP addresses (`0.0.0.0/0` for cloud deployment).
4. Paste connection string into `MONGODB_URI`.

---

## 9. Verification & Testing Report

| Test Category | Target Component | Status | Result Summary |
|---|---|---|---|
| **Compilation** | Backend (Spring Boot 3.2.5) | **PASSED** | 60 source files compiled with 0 errors via Maven |
| **Database** | MongoDB 8.0 Connection | **PASSED** | DataInitializer seeded admin, profile, 4 projects, 24 skills, education, certs |
| **Authentication** | POST `/api/auth/login` | **PASSED** | Verified BCrypt hash match; issued valid HMAC-SHA256 JWT |
| **Security** | Unauthorized Access Guard | **PASSED** | 401 Unauthorized returned when accessing `/api/admin/*` without token |
| **CRUD Lifecycle**| Admin Projects API | **PASSED** | Created, fetched, updated, and deleted test project with valid JWT |
| **Contact Form** | Anti-Spam & Submission | **PASSED** | Honeypot filtering, rate-limit check, message stored with UNREAD status |
| **Message Mgmt** | Admin Patch `/read` | **PASSED** | Status updated to READ and verified in database query |
| **Frontend Build**| Next.js 14 Production Build | **PASSED** | All 13 routes pre-rendered statically with optimal bundle sizes |
| **Asset Download**| Resume PDF Download | **PASSED** | Verified HTTP 200 on `/Praveen_Prakash_Resume.pdf` (55,735 bytes) |
| **Dashboard UI** | SaaS Admin Panel | **PASSED** | Overview stats, profile editor, entity modals, message viewer operational |

---

## License
MIT License © 2026 Praveen Prakash. All rights reserved.
