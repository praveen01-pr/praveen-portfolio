package com.praveen.portfolio.config;

import com.praveen.portfolio.model.*;
import com.praveen.portfolio.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataInitializer.class);

    @Autowired
    private AdminUserRepository adminUserRepository;

    @Autowired
    private ProfileRepository profileRepository;

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private SkillRepository skillRepository;

    @Autowired
    private ExperienceRepository experienceRepository;

    @Autowired
    private EducationRepository educationRepository;

    @Autowired
    private CertificationRepository certificationRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Value("${app.admin.username:admin}")
    private String adminUsername;

    @Value("${app.admin.email:ryakalapraveen4@gmail.com}")
    private String adminEmail;

    @Value("${app.admin.initial-password:PraveenAdmin2026!}")
    private String adminPassword;

    @Override
    public void run(String... args) {
        seedAdminUser();
        seedProfile();
        seedProjects();
        seedSkills();
        seedExperience();
        seedEducation();
        seedCertifications();
    }

    private void seedAdminUser() {
        if (adminUserRepository.count() == 0) {
            AdminUser admin = new AdminUser(
                    adminUsername,
                    adminEmail,
                    passwordEncoder.encode(adminPassword),
                    "ADMIN"
            );
            adminUserRepository.save(admin);
            logger.info("Admin user bootstrapped successfully with username: {}", adminUsername);
        }
    }

    private void seedProfile() {
        if (profileRepository.count() == 0) {
            Profile profile = new Profile();
            profile.setName("Praveen Prakash");
            profile.setTitle("AI Engineer | Full Stack Developer | Software Developer");
            profile.setBio("I am a Computer Science graduate specializing in Data Science from Malla Reddy University (Graduated May 2026), passionate about building intelligent applications, scalable web platforms, and AI-powered solutions. Certified in IBM Full Stack Development, with hands-on expertise across Java Spring Boot, React, Next.js, Python, and Machine Learning.");
            profile.setLocation("Hyderabad, India");
            profile.setEmail("ryakalapraveen4@gmail.com");
            profile.setProfileImage("/images/praveen-avatar.png");
            profile.setResumeUrl("/Praveen_Prakash_Resume.pdf");
            profile.setGithubUrl("https://github.com/praveen01-pr");
            profile.setLinkedinUrl("https://www.linkedin.com/in/praveenprakash04");
            profileRepository.save(profile);
            logger.info("Portfolio profile seeded successfully.");
        }
    }

    private void seedProjects() {
        // Ensure PG Made Eazy is #1 priority, CaptionAI is #2 with live Vercel links
        projectRepository.findBySlug("pg-made-eazy").ifPresent(p -> {
            p.setLiveDemoUrl("https://p-gmade-eazyyy.vercel.app/");
            p.setCreatedAt(Instant.now());
            projectRepository.save(p);
        });
        projectRepository.findBySlug("captionai-ai-image-caption-generator").ifPresent(p -> {
            p.setLiveDemoUrl("https://caption-ai-alpha.vercel.app/");
            p.setCreatedAt(Instant.now().minusSeconds(3600));
            projectRepository.save(p);
        });
        projectRepository.findBySlug("aviation-crash-data-analytics").ifPresent(p -> {
            p.setCreatedAt(Instant.now().minusSeconds(86400 * 10));
            projectRepository.save(p);
        });
        projectRepository.findBySlug("youtube-analytics-dashboard").ifPresent(p -> {
            p.setCreatedAt(Instant.now().minusSeconds(86400 * 20));
            projectRepository.save(p);
        });

        if (projectRepository.count() == 0) {
            // Project 1: PG Made Eazy (Priority 1)
            Project p1 = new Project();
            p1.setTitle("PG Made Eazy");
            p1.setSlug("pg-made-eazy");
            p1.setDescription("A full-stack PG accommodation management and discovery application.");
            p1.setDetailedDescription("A comprehensive accommodation discovery and management platform designed to streamline searching, booking, and administrative oversight for paying guest accommodations. Built with a React frontend, robust Spring Boot REST backend, MongoDB, and secure JWT authentication.");
            p1.setTechnologies(Arrays.asList("React", "Spring Boot", "Java", "MongoDB", "REST APIs", "JWT", "Tailwind CSS"));
            p1.setGithubUrl("https://github.com/praveen01-pr/PGMadeEazyyy.git");
            p1.setLiveDemoUrl("https://p-gmade-eazyyy.vercel.app/");
            p1.setImageUrl("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1000&auto=format&fit=crop&q=80");
            p1.setFeatured(true);
            p1.setCreatedAt(Instant.now());
            p1.setUpdatedAt(Instant.now());
            projectRepository.save(p1);

            // Project 2: CaptionAI (Priority 2)
            Project p2 = new Project();
            p2.setTitle("CaptionAI – AI Image Caption Generator");
            p2.setSlug("captionai-ai-image-caption-generator");
            p2.setDescription("An AI-powered image captioning application that generates natural language descriptions from uploaded images.");
            p2.setDetailedDescription("An AI-powered image captioning application that generates natural language descriptions from uploaded images. Implementation includes image upload, Vision Transformer (ViT) feature extraction, GPT-2 caption generation, LoRA fine-tuning for parameter-efficient adaptation, REST API integration, and evaluation using METEOR, ROUGE-L, and SacreBLEU.");
            p2.setTechnologies(Arrays.asList("React", "Next.js", "Node.js", "Vision Transformer", "GPT-2", "LoRA", "Flickr30k", "PyTorch"));
            p2.setGithubUrl("https://github.com/praveen01-pr/TridentCaptionAI.git");
            p2.setLiveDemoUrl("https://caption-ai-alpha.vercel.app/");
            p2.setImageUrl("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1000&auto=format&fit=crop&q=80");
            p2.setFeatured(true);
            p2.setCreatedAt(Instant.now().minusSeconds(3600));
            p2.setUpdatedAt(Instant.now());
            projectRepository.save(p2);

            // Project 3
            Project p3 = new Project();
            p3.setTitle("Aviation Crash Data Analytics");
            p3.setSlug("aviation-crash-data-analytics");
            p3.setDescription("An analytics application involving aviation crash data, data preprocessing, exploratory data analysis, visualization, and machine learning classification.");
            p3.setDetailedDescription("An end-to-end data analytics and predictive modeling system analyzing historical aviation accidents. Involves extensive data cleaning, imputation, exploratory data analysis (EDA), interactive geospatial and temporal visualizations using Plotly and Streamlit, and predictive classification using Logistic Regression and XGBoost.");
            p3.setTechnologies(Arrays.asList("Python", "Pandas", "Plotly", "Streamlit", "Logistic Regression", "XGBoost", "Scikit-Learn"));
            p3.setGithubUrl("https://github.com/praveen01-pr");
            p3.setLiveDemoUrl("");
            p3.setImageUrl("https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1000&auto=format&fit=crop&q=80");
            p3.setFeatured(true);
            p3.setCreatedAt(Instant.now().minusSeconds(86400 * 10));
            p3.setUpdatedAt(Instant.now());
            projectRepository.save(p3);

            // Project 4
            Project p4 = new Project();
            p4.setTitle("YouTube Analytics Dashboard");
            p4.setSlug("youtube-analytics-dashboard");
            p4.setDescription("An interactive data analytics project for exploring YouTube channel performance and visualizing relevant metrics.");
            p4.setDetailedDescription("An interactive business intelligence and data analytics dashboard for exploring YouTube channel metrics, viewer retention curves, engagement ratios, and growth trajectory. Built using Python and Pandas for pipeline processing and Tableau for executive dashboards.");
            p4.setTechnologies(Arrays.asList("Python", "Pandas", "Tableau", "Data Analysis", "KPI Tracking"));
            p4.setGithubUrl("https://github.com/praveen01-pr");
            p4.setLiveDemoUrl("");
            p4.setImageUrl("https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1000&auto=format&fit=crop&q=80");
            p4.setFeatured(true);
            p4.setCreatedAt(Instant.now().minusSeconds(86400 * 20));
            p4.setUpdatedAt(Instant.now());
            projectRepository.save(p4);

            logger.info("Projects seeded successfully.");
        }
    }

    private void seedSkills() {
        if (skillRepository.count() == 0) {
            List<Skill> skills = Arrays.asList(
                    // AI & Data Science
                    new Skill("Python", "AI & Data Science", "Code", 1),
                    new Skill("Vision Transformer (ViT)", "AI & Data Science", "Eye", 2),
                    new Skill("GPT-2 & LLMs", "AI & Data Science", "Bot", 3),
                    new Skill("LoRA Fine-Tuning", "AI & Data Science", "Cpu", 4),
                    new Skill("Machine Learning", "AI & Data Science", "Brain", 5),
                    new Skill("Deep Learning", "AI & Data Science", "Network", 6),
                    new Skill("Pandas & NumPy", "AI & Data Science", "Binary", 7),
                    new Skill("XGBoost", "AI & Data Science", "Zap", 8),

                    // Backend & Architecture
                    new Skill("Java", "Backend & Core", "Coffee", 9),
                    new Skill("Spring Boot", "Backend & Core", "Flame", 10),
                    new Skill("Spring Security & JWT", "Backend & Core", "ShieldCheck", 11),
                    new Skill("RESTful APIs", "Backend & Core", "Server", 12),
                    new Skill("Node.js", "Backend & Core", "Layers", 13),
                    new Skill("Microservices Architecture", "Backend & Core", "Workflow", 14),

                    // Frontend Development
                    new Skill("React", "Frontend", "Atom", 15),
                    new Skill("Next.js", "Frontend", "Compass", 16),
                    new Skill("TypeScript", "Frontend", "FileCode", 17),
                    new Skill("Tailwind CSS", "Frontend", "Palette", 18),
                    new Skill("Framer Motion", "Frontend", "Sparkles", 19),

                    // Databases & Tools
                    new Skill("MongoDB", "Databases & Tools", "Database", 20),
                    new Skill("MySQL", "Databases & Tools", "HardDrive", 21),
                    new Skill("Git & GitHub", "Databases & Tools", "GitBranch", 22),
                    new Skill("Cloudinary", "Databases & Tools", "Cloud", 23),
                    new Skill("Tableau", "Databases & Tools", "BarChart2", 24)
            );
            skillRepository.saveAll(skills);
            logger.info("Skills seeded successfully.");
        }
    }

    private void seedExperience() {
        if (experienceRepository.count() == 0) {
            Experience exp = new Experience();
            exp.setCompany("GPA for Educational Services");
            exp.setPosition("Data Analyst Intern");
            exp.setDescription("Engineered automated data processing pipelines and interactive KPI dashboards using Python and SQL. Accelerated reporting turnaround by over 40% and improved data validation reliability across educational metric datasets.");
            exp.setStartDate("Aug 2025");
            exp.setEndDate("Jan 2026");
            exp.setTechnologies(Arrays.asList("Python", "SQL", "Pandas", "KPI Dashboards", "EDA", "Data Validation"));
            experienceRepository.save(exp);
            logger.info("Experience seeded successfully.");
        }
    }

    private void seedEducation() {
        if (educationRepository.count() == 0) {
            Education edu = new Education();
            edu.setInstitution("Malla Reddy University");
            edu.setDegree("B.Tech in Computer Science and Engineering");
            edu.setSpecialization("Data Science");
            edu.setStartYear("2022");
            edu.setEndYear("2026");
            edu.setDescription("Graduated May 2026 with 8.7 CGPA. Specialized coursework in AI, Machine Learning, Deep Learning, Cloud Computing, Data Structures, and Enterprise Software Systems.");
            educationRepository.save(edu);
            logger.info("Education seeded successfully.");
        }
    }

    private void seedCertifications() {
        if (certificationRepository.count() == 0) {
            Certification c1 = new Certification();
            c1.setName("IBM Certified Full Stack Developer");
            c1.setIssuer("IBM");
            c1.setIssueDate("2025");
            c1.setCredentialUrl("https://www.coursera.org/account/accomplishments/specialization");
            certificationRepository.save(c1);

            Certification c2 = new Certification();
            c2.setName("Data Science & Machine Learning Specialization");
            c2.setIssuer("DeepLearning.AI");
            c2.setIssueDate("2025");
            c2.setCredentialUrl("https://www.coursera.org");
            certificationRepository.save(c2);

            logger.info("Certifications seeded successfully.");
        }
    }
}
