"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authService } from "../../../services/authService";
import { portfolioService } from "../../../services/portfolioService";
import {
  Profile,
  Project,
  Skill,
  Experience,
  Education,
  Certification,
  ContactMessage,
  DashboardStats,
} from "../../../types";
import {
  LayoutDashboard,
  User,
  FolderGit2,
  Cpu,
  Briefcase,
  GraduationCap,
  Award,
  Mail,
  Settings,
  LogOut,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Eye,
  Upload,
  Loader2,
  X,
  Save,
} from "lucide-react";
import Link from "next/link";
import Toast from "../../../components/Toast";

export default function AdminDashboardPage() {
  const router = useRouter();

  // Active Tab
  const [activeTab, setActiveTab] = useState<
    | "overview"
    | "profile"
    | "projects"
    | "skills"
    | "experience"
    | "education"
    | "certifications"
    | "messages"
    | "settings"
  >("overview");

  // State data
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experience, setExperience] = useState<Experience[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  // Loading & Feedback
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Modals state
  const [projectModal, setProjectModal] = useState<{
    open: boolean;
    project: Partial<Project> | null;
  }>({ open: false, project: null });

  const [skillModal, setSkillModal] = useState<{
    open: boolean;
    skill: Partial<Skill> | null;
  }>({ open: false, skill: null });

  const [expModal, setExpModal] = useState<{
    open: boolean;
    exp: Partial<Experience> | null;
  }>({ open: false, exp: null });

  const [eduModal, setEduModal] = useState<{
    open: boolean;
    edu: Partial<Education> | null;
  }>({ open: false, edu: null });

  const [certModal, setCertModal] = useState<{
    open: boolean;
    cert: Partial<Certification> | null;
  }>({ open: false, cert: null });

  const [uploadingImage, setUploadingImage] = useState(false);

  // Verify authentication & load initial data
  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push("/admin/login");
      return;
    }
    loadAllData();
  }, [router]);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [
        statsRes,
        profileRes,
        projectsRes,
        skillsRes,
        expRes,
        eduRes,
        certRes,
        msgRes,
      ] = await Promise.all([
        portfolioService.getDashboardStats().catch(() => null),
        portfolioService.getProfile().catch(() => null),
        portfolioService.getProjects().catch(() => []),
        portfolioService.getSkills().catch(() => []),
        portfolioService.getExperience().catch(() => []),
        portfolioService.getEducation().catch(() => []),
        portfolioService.getCertifications().catch(() => []),
        portfolioService.getMessages().catch(() => []),
      ]);

      if (statsRes) setStats(statsRes);
      if (profileRes) setProfile(profileRes);
      setProjects(projectsRes);
      setSkills(skillsRes);
      setExperience(expRes);
      setEducation(eduRes);
      setCertifications(certRes);
      setMessages(msgRes);
    } catch (err) {
      console.error(err);
      setToast({ type: "error", message: "Failed to load dashboard data." });
    } finally {
      setLoading(false);
    }
  };

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3500);
  };

  const handleLogout = () => {
    authService.logout();
  };

  // Profile Save
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    try {
      const updated = await portfolioService.updateProfile(profile);
      setProfile(updated);
      showToast("success", "Profile updated successfully!");
    } catch {
      showToast("error", "Failed to update profile.");
    }
  };

  // Projects CRUD
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectModal.project) return;
    try {
      if (projectModal.project.id) {
        await portfolioService.updateProject(
          projectModal.project.id,
          projectModal.project
        );
        showToast("success", "Project updated successfully!");
      } else {
        await portfolioService.createProject(projectModal.project);
        showToast("success", "Project created successfully!");
      }
      setProjectModal({ open: false, project: null });
      const refreshed = await portfolioService.getProjects();
      setProjects(refreshed);
    } catch (err: any) {
      showToast(
        "error",
        err.response?.data?.message || "Failed to save project."
      );
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      await portfolioService.deleteProject(id);
      setProjects(projects.filter((p) => p.id !== id));
      showToast("success", "Project deleted successfully.");
    } catch {
      showToast("error", "Failed to delete project.");
    }
  };

  // File Upload handler for Project Image / Profile Image
  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: "project" | "profile"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    try {
      const url = await portfolioService.uploadFile(file, "portfolio");
      if (target === "project" && projectModal.project) {
        setProjectModal({
          ...projectModal,
          project: { ...projectModal.project, imageUrl: url },
        });
      } else if (target === "profile" && profile) {
        setProfile({ ...profile, profileImage: url });
      }
      showToast("success", "Asset uploaded successfully!");
    } catch (err) {
      showToast("error", "Failed to upload asset.");
    } finally {
      setUploadingImage(false);
    }
  };

  // Skills CRUD
  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillModal.skill) return;
    try {
      if (skillModal.skill.id) {
        await portfolioService.updateSkill(
          skillModal.skill.id,
          skillModal.skill
        );
        showToast("success", "Skill updated!");
      } else {
        await portfolioService.createSkill(skillModal.skill);
        showToast("success", "Skill added!");
      }
      setSkillModal({ open: false, skill: null });
      const refreshed = await portfolioService.getSkills();
      setSkills(refreshed);
    } catch {
      showToast("error", "Failed to save skill.");
    }
  };

  const handleDeleteSkill = async (id: string) => {
    if (!confirm("Delete this skill?")) return;
    try {
      await portfolioService.deleteSkill(id);
      setSkills(skills.filter((s) => s.id !== id));
      showToast("success", "Skill deleted.");
    } catch {
      showToast("error", "Failed to delete skill.");
    }
  };

  // Experience CRUD
  const handleSaveExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expModal.exp) return;
    try {
      if (expModal.exp.id) {
        await portfolioService.updateExperience(expModal.exp.id, expModal.exp);
        showToast("success", "Experience updated!");
      } else {
        await portfolioService.createExperience(expModal.exp);
        showToast("success", "Experience added!");
      }
      setExpModal({ open: false, exp: null });
      const refreshed = await portfolioService.getExperience();
      setExperience(refreshed);
    } catch {
      showToast("error", "Failed to save experience.");
    }
  };

  const handleDeleteExperience = async (id: string) => {
    if (!confirm("Delete experience entry?")) return;
    try {
      await portfolioService.deleteExperience(id);
      setExperience(experience.filter((e) => e.id !== id));
      showToast("success", "Experience removed.");
    } catch {
      showToast("error", "Failed to remove experience.");
    }
  };

  // Education CRUD
  const handleSaveEducation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eduModal.edu) return;
    try {
      if (eduModal.edu.id) {
        await portfolioService.updateEducation(eduModal.edu.id, eduModal.edu);
        showToast("success", "Education entry updated!");
      } else {
        await portfolioService.createEducation(eduModal.edu);
        showToast("success", "Education entry created!");
      }
      setEduModal({ open: false, edu: null });
      const refreshed = await portfolioService.getEducation();
      setEducation(refreshed);
    } catch {
      showToast("error", "Failed to save education entry.");
    }
  };

  const handleDeleteEducation = async (id: string) => {
    if (!confirm("Delete this education entry?")) return;
    try {
      await portfolioService.deleteEducation(id);
      setEducation(education.filter((e) => e.id !== id));
      showToast("success", "Education entry deleted.");
    } catch {
      showToast("error", "Failed to delete education entry.");
    }
  };

  // Certifications CRUD
  const handleSaveCertification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!certModal.cert) return;
    try {
      if (certModal.cert.id) {
        await portfolioService.updateCertification(
          certModal.cert.id,
          certModal.cert
        );
        showToast("success", "Certification updated!");
      } else {
        await portfolioService.createCertification(certModal.cert);
        showToast("success", "Certification created!");
      }
      setCertModal({ open: false, cert: null });
      const refreshed = await portfolioService.getCertifications();
      setCertifications(refreshed);
    } catch {
      showToast("error", "Failed to save certification.");
    }
  };

  const handleDeleteCertification = async (id: string) => {
    if (!confirm("Delete this certification?")) return;
    try {
      await portfolioService.deleteCertification(id);
      setCertifications(certifications.filter((c) => c.id !== id));
      showToast("success", "Certification removed.");
    } catch {
      showToast("error", "Failed to delete certification.");
    }
  };

  // Messages Actions
  const handleMarkAsRead = async (id: string) => {
    try {
      await portfolioService.markMessageAsRead(id);
      setMessages(
        messages.map((m) => (m.id === id ? { ...m, status: "READ" } : m))
      );
      showToast("success", "Message marked as read.");
    } catch {
      showToast("error", "Failed to update message status.");
    }
  };

  const handleDeleteMessage = async (id: string) => {
    if (!confirm("Delete this contact message?")) return;
    try {
      await portfolioService.deleteMessage(id);
      setMessages(messages.filter((m) => m.id !== id));
      showToast("success", "Message deleted.");
    } catch {
      showToast("error", "Failed to delete message.");
    }
  };

  const NAV_ITEMS = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "profile", label: "Profile", icon: User },
    { id: "projects", label: "Projects", icon: FolderGit2, badge: projects.length },
    { id: "skills", label: "Skills", icon: Cpu, badge: skills.length },
    { id: "experience", label: "Experience", icon: Briefcase, badge: experience.length },
    { id: "education", label: "Education", icon: GraduationCap, badge: education.length },
    { id: "certifications", label: "Certifications", icon: Award, badge: certifications.length },
    {
      id: "messages",
      label: "Messages",
      icon: Mail,
      badge: messages.filter((m) => m.status === "UNREAD").length,
    },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#090a0c] text-[#f4f4f5] flex flex-col pt-16">
      {/* Toast */}
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      {/* Top Bar */}
      <header className="h-16 border-b border-[#20232a] bg-[#0d0e12] px-6 flex items-center justify-between fixed top-0 left-0 right-0 z-40">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-[#14161a] border border-[#252830] flex items-center justify-center font-mono font-bold text-xs text-[#ccff00]">
            PP
          </div>
          <div>
            <h1 className="text-sm font-bold text-white flex items-center gap-2">
              Portfolio SaaS Control Panel
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/30 text-[#ccff00]">
                Admin
              </span>
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Link
            href="/"
            target="_blank"
            className="flex items-center space-x-1.5 text-xs font-mono text-[#a1a1aa] hover:text-[#ccff00] transition-colors"
          >
            <span>Live Portfolio</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#16181f] border border-[#232630] text-xs font-mono text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 border-r border-[#20232a] bg-[#0d0e12] p-4 flex flex-col justify-between hidden md:flex min-h-[calc(100vh-64px)]">
          <div className="space-y-1">
            <div className="text-[10px] font-mono text-[#71717a] uppercase px-3 py-2">
              Navigation
            </div>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? "bg-[#ccff00] text-[#0a0b0d] font-bold shadow-neon-sm"
                      : "text-[#a1a1aa] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                        isActive
                          ? "bg-black text-white font-bold"
                          : "bg-[#181b22] text-[#ccff00] border border-[#252830]"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-3 rounded-2xl bg-[#111317] border border-[#20232a] text-xs font-mono text-[#71717a] space-y-1">
            <div className="text-[10px] text-white font-semibold">Backend Status</div>
            <div className="flex items-center text-[#ccff00] text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ccff00] inline-block mr-1.5 animate-pulse" />
              Connected (Spring Boot + Mongo)
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 sm:p-10 overflow-y-auto max-w-7xl">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  Dashboard Overview
                </h2>
                <p className="text-xs font-mono text-[#71717a] mt-1">
                  Live system metrics and administrative summary
                </p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-6 rounded-2xl bg-[#111317] border border-[#20232a]">
                  <div className="text-xs font-mono text-[#71717a] uppercase mb-1">
                    Total Projects
                  </div>
                  <div className="text-3xl font-bold font-mono text-[#ccff00]">
                    {projects.length}
                  </div>
                  <div className="text-[11px] text-[#a1a1aa] mt-2">
                    {projects.filter((p) => p.featured).length} Featured on home
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#111317] border border-[#20232a]">
                  <div className="text-xs font-mono text-[#71717a] uppercase mb-1">
                    Skills Registered
                  </div>
                  <div className="text-3xl font-bold font-mono text-white">
                    {skills.length}
                  </div>
                  <div className="text-[11px] text-[#a1a1aa] mt-2">
                    Across 4 core categories
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#111317] border border-[#20232a]">
                  <div className="text-xs font-mono text-[#71717a] uppercase mb-1">
                    Messages Received
                  </div>
                  <div className="text-3xl font-bold font-mono text-white">
                    {messages.length}
                  </div>
                  <div className="text-[11px] text-[#ccff00] mt-2">
                    {messages.filter((m) => m.status === "UNREAD").length} Unread submissions
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#111317] border border-[#20232a]">
                  <div className="text-xs font-mono text-[#71717a] uppercase mb-1">
                    Work Experience
                  </div>
                  <div className="text-3xl font-bold font-mono text-white">
                    {experience.length}
                  </div>
                  <div className="text-[11px] text-[#a1a1aa] mt-2">
                    Verified positions
                  </div>
                </div>
              </div>

              {/* Recent Messages & Projects */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Messages */}
                <div className="p-6 rounded-3xl bg-[#111317] border border-[#20232a] space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                      Recent Inquiries
                    </h3>
                    <button
                      onClick={() => setActiveTab("messages")}
                      className="text-xs font-mono text-[#ccff00] hover:underline"
                    >
                      View All
                    </button>
                  </div>

                  <div className="space-y-3">
                    {messages.slice(0, 4).map((msg) => (
                      <div
                        key={msg.id}
                        className="p-3.5 rounded-xl bg-[#16181f] border border-[#232630] space-y-1"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-white">{msg.name}</span>
                          <span className="text-[10px] font-mono text-[#71717a]">
                            {new Date(msg.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="text-xs text-[#ccff00] font-mono">
                          {msg.subject}
                        </div>
                        <p className="text-xs text-[#a1a1aa] line-clamp-1">
                          {msg.message}
                        </p>
                      </div>
                    ))}
                    {messages.length === 0 && (
                      <p className="text-xs text-[#71717a] font-mono py-4 text-center">
                        No contact messages received yet.
                      </p>
                    )}
                  </div>
                </div>

                {/* Recently Updated Projects */}
                <div className="p-6 rounded-3xl bg-[#111317] border border-[#20232a] space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                      Active Projects
                    </h3>
                    <button
                      onClick={() => setActiveTab("projects")}
                      className="text-xs font-mono text-[#ccff00] hover:underline"
                    >
                      Manage
                    </button>
                  </div>

                  <div className="space-y-3">
                    {projects.slice(0, 4).map((proj) => (
                      <div
                        key={proj.id}
                        className="p-3.5 rounded-xl bg-[#16181f] border border-[#232630] flex items-center justify-between"
                      >
                        <div>
                          <div className="text-xs font-bold text-white">
                            {proj.title}
                          </div>
                          <div className="text-[11px] text-[#71717a] font-mono">
                            {proj.technologies?.slice(0, 3).join(", ")}
                          </div>
                        </div>
                        {proj.featured && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#ccff00]/10 border border-[#ccff00]/30 text-[#ccff00]">
                            Featured
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PROFILE */}
          {activeTab === "profile" && profile && (
            <div className="max-w-3xl space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  Profile Management
                </h2>
                <p className="text-xs font-mono text-[#71717a] mt-1">
                  Update public introductory info and contact metadata
                </p>
              </div>

              <form
                onSubmit={handleSaveProfile}
                className="p-8 rounded-3xl bg-[#111317] border border-[#20232a] space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) =>
                        setProfile({ ...profile, name: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                      Professional Title
                    </label>
                    <input
                      type="text"
                      value={profile.title}
                      onChange={(e) =>
                        setProfile({ ...profile, title: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                    Bio / Introduction
                  </label>
                  <textarea
                    rows={4}
                    value={profile.bio}
                    onChange={(e) =>
                      setProfile({ ...profile, bio: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) =>
                        setProfile({ ...profile, email: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      value={profile.location}
                      onChange={(e) =>
                        setProfile({ ...profile, location: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                      GitHub URL
                    </label>
                    <input
                      type="text"
                      value={profile.githubUrl}
                      onChange={(e) =>
                        setProfile({ ...profile, githubUrl: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                      LinkedIn URL
                    </label>
                    <input
                      type="text"
                      value={profile.linkedinUrl}
                      onChange={(e) =>
                        setProfile({ ...profile, linkedinUrl: e.target.value })
                      }
                      className="w-full px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-[#1e2129]">
                  <button
                    type="submit"
                    className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs font-mono uppercase tracking-wider hover:bg-[#bceb00] transition-all"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Profile Changes</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 3: PROJECTS */}
          {activeTab === "projects" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    Projects Management
                  </h2>
                  <p className="text-xs font-mono text-[#71717a] mt-1">
                    Manage portfolio projects, tech stacks, and source links
                  </p>
                </div>
                <button
                  onClick={() =>
                    setProjectModal({
                      open: true,
                      project: {
                        title: "",
                        slug: "",
                        description: "",
                        detailedDescription: "",
                        technologies: [],
                        featured: true,
                        githubUrl: "",
                        liveDemoUrl: "",
                      },
                    })
                  }
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs font-mono uppercase tracking-wider hover:bg-[#bceb00] transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Project</span>
                </button>
              </div>

              {/* Projects Table / List */}
              <div className="rounded-3xl bg-[#111317] border border-[#20232a] overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#16181f] text-[#71717a] font-mono uppercase border-b border-[#20232a]">
                    <tr>
                      <th className="p-4">Project Title</th>
                      <th className="p-4">Slug</th>
                      <th className="p-4">Featured</th>
                      <th className="p-4">Technologies</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1e2129]">
                    {projects.map((proj) => (
                      <tr key={proj.id} className="hover:bg-white/[0.02]">
                        <td className="p-4 font-bold text-white">
                          {proj.title}
                        </td>
                        <td className="p-4 font-mono text-[#a1a1aa]">
                          {proj.slug}
                        </td>
                        <td className="p-4">
                          {proj.featured ? (
                            <span className="px-2 py-0.5 rounded-md bg-[#ccff00]/10 text-[#ccff00] font-mono text-[10px]">
                              Yes
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-md bg-white/5 text-[#71717a] font-mono text-[10px]">
                              No
                            </span>
                          )}
                        </td>
                        <td className="p-4 font-mono text-[#71717a] max-w-xs truncate">
                          {proj.technologies?.join(", ")}
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() =>
                              setProjectModal({ open: true, project: proj })
                            }
                            className="p-1.5 rounded-lg bg-[#16181f] border border-[#252830] text-[#a1a1aa] hover:text-[#ccff00] transition-colors"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(proj.id)}
                            className="p-1.5 rounded-lg bg-[#16181f] border border-[#252830] text-red-400 hover:bg-red-500/10 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: SKILLS */}
          {activeTab === "skills" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    Skills Management
                  </h2>
                  <p className="text-xs font-mono text-[#71717a] mt-1">
                    Add and organize technologies across skill categories
                  </p>
                </div>
                <button
                  onClick={() =>
                    setSkillModal({
                      open: true,
                      skill: {
                        name: "",
                        category: "AI & Data Science",
                        displayOrder: skills.length + 1,
                      },
                    })
                  }
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs font-mono uppercase tracking-wider hover:bg-[#bceb00] transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Skill</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {skills.map((s) => (
                  <div
                    key={s.id}
                    className="p-4 rounded-2xl bg-[#111317] border border-[#20232a] flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-sm text-white">
                        {s.name}
                      </div>
                      <div className="text-[10px] font-mono text-[#ccff00]">
                        {s.category}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <button
                        onClick={() =>
                          setSkillModal({ open: true, skill: s })
                        }
                        className="p-1.5 rounded-lg bg-[#16181f] text-[#a1a1aa] hover:text-[#ccff00]"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteSkill(s.id)}
                        className="p-1.5 rounded-lg bg-[#16181f] text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: EXPERIENCE */}
          {activeTab === "experience" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    Work Experience
                  </h2>
                  <p className="text-xs font-mono text-[#71717a] mt-1">
                    Manage professional career milestones and internship entries
                  </p>
                </div>
                <button
                  onClick={() =>
                    setExpModal({
                      open: true,
                      exp: {
                        company: "",
                        position: "",
                        description: "",
                        startDate: "",
                        endDate: "",
                        technologies: [],
                      },
                    })
                  }
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs font-mono uppercase tracking-wider hover:bg-[#bceb00] transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Experience</span>
                </button>
              </div>

              <div className="space-y-4">
                {experience.map((e) => (
                  <div
                    key={e.id}
                    className="p-6 rounded-3xl bg-[#111317] border border-[#20232a] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {e.position}
                      </h3>
                      <div className="text-xs font-semibold text-[#ccff00]">
                        {e.company} ({e.startDate} – {e.endDate || "Present"})
                      </div>
                      <p className="text-xs text-[#a1a1aa] mt-2 max-w-2xl">
                        {e.description}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 flex-shrink-0">
                      <button
                        onClick={() => setExpModal({ open: true, exp: e })}
                        className="p-2 rounded-xl bg-[#16181f] border border-[#252830] text-[#a1a1aa] hover:text-[#ccff00]"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteExperience(e.id)}
                        className="p-2 rounded-xl bg-[#16181f] border border-[#252830] text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: EDUCATION */}
          {activeTab === "education" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    Education
                  </h2>
                  <p className="text-xs font-mono text-[#71717a] mt-1">
                    Manage academic degrees and university records
                  </p>
                </div>
                <button
                  onClick={() =>
                    setEduModal({
                      open: true,
                      edu: {
                        institution: "",
                        degree: "",
                        specialization: "",
                        startYear: "",
                        endYear: "",
                        description: "",
                      },
                    })
                  }
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs font-mono uppercase tracking-wider hover:bg-[#bceb00] transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Education</span>
                </button>
              </div>

              <div className="space-y-4">
                {education.map((e) => (
                  <div
                    key={e.id}
                    className="p-6 rounded-3xl bg-[#111317] border border-[#20232a] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {e.degree}
                      </h3>
                      <div className="text-xs font-semibold text-[#ccff00]">
                        {e.institution} ({e.startYear} – {e.endYear})
                      </div>
                      <p className="text-xs text-[#a1a1aa] mt-2 max-w-2xl">
                        {e.description}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 flex-shrink-0">
                      <button
                        onClick={() => setEduModal({ open: true, edu: e })}
                        className="p-2 rounded-xl bg-[#16181f] border border-[#252830] text-[#a1a1aa] hover:text-[#ccff00]"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteEducation(e.id)}
                        className="p-2 rounded-xl bg-[#16181f] border border-[#252830] text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: CERTIFICATIONS */}
          {activeTab === "certifications" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">
                    Certifications
                  </h2>
                  <p className="text-xs font-mono text-[#71717a] mt-1">
                    Manage accreditations, badges, and credential links
                  </p>
                </div>
                <button
                  onClick={() =>
                    setCertModal({
                      open: true,
                      cert: {
                        name: "",
                        issuer: "",
                        issueDate: "",
                        credentialUrl: "",
                      },
                    })
                  }
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs font-mono uppercase tracking-wider hover:bg-[#bceb00] transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Certification</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certifications.map((c) => (
                  <div
                    key={c.id}
                    className="p-6 rounded-2xl bg-[#111317] border border-[#20232a] flex items-center justify-between"
                  >
                    <div>
                      <h3 className="text-sm font-bold text-white">{c.name}</h3>
                      <div className="text-xs font-mono text-[#ccff00] mt-0.5">
                        {c.issuer} • {c.issueDate}
                      </div>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <button
                        onClick={() => setCertModal({ open: true, cert: c })}
                        className="p-1.5 rounded-lg bg-[#16181f] text-[#a1a1aa] hover:text-[#ccff00]"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteCertification(c.id)}
                        className="p-1.5 rounded-lg bg-[#16181f] text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: MESSAGES */}
          {activeTab === "messages" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  Contact Messages
                </h2>
                <p className="text-xs font-mono text-[#71717a] mt-1">
                  View and manage inbound recruiter and collaboration inquiries
                </p>
              </div>

              <div className="space-y-4">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`p-6 rounded-3xl border transition-all ${
                      m.status === "UNREAD"
                        ? "bg-[#14181a] border-[#ccff00]/40"
                        : "bg-[#111317] border-[#20232a]"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-white text-sm">
                            {m.name}
                          </span>
                          <span className="text-xs font-mono text-[#ccff00]">
                            &lt;{m.email}&gt;
                          </span>
                          {m.status === "UNREAD" && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#ccff00] text-black font-bold">
                              NEW
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-bold text-white mt-1">
                          {m.subject}
                        </div>
                      </div>
                      <div className="text-[11px] font-mono text-[#71717a]">
                        {new Date(m.createdAt).toLocaleString()}
                      </div>
                    </div>

                    <p className="text-xs text-[#a1a1aa] leading-relaxed whitespace-pre-wrap mb-4 bg-[#16181f] p-4 rounded-xl border border-[#232630]">
                      {m.message}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-[#1e2129]">
                      <a
                        href={`mailto:${m.email}?subject=Re: ${encodeURIComponent(
                          m.subject
                        )}`}
                        className="text-xs font-mono text-[#ccff00] hover:underline"
                      >
                        Reply via Email
                      </a>

                      <div className="flex items-center space-x-2">
                        {m.status === "UNREAD" && (
                          <button
                            onClick={() => handleMarkAsRead(m.id)}
                            className="px-3 py-1.5 rounded-lg bg-[#16181f] text-xs font-mono text-white hover:border-[#ccff00] transition-colors"
                          >
                            Mark Read
                          </button>
                        )}
                        <button
                          onClick={() => handleDeleteMessage(m.id)}
                          className="p-1.5 rounded-lg bg-[#16181f] text-red-400 hover:bg-red-500/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {messages.length === 0 && (
                  <p className="text-xs font-mono text-[#71717a] py-8 text-center">
                    No inquiries received yet.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* TAB 9: SETTINGS */}
          {activeTab === "settings" && (
            <div className="max-w-2xl space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  System Settings & Health
                </h2>
                <p className="text-xs font-mono text-[#71717a] mt-1">
                  Architecture environment configurations and connection status
                </p>
              </div>

              <div className="p-8 rounded-3xl bg-[#111317] border border-[#20232a] space-y-6">
                <div className="space-y-3 font-mono text-xs">
                  <div className="flex justify-between py-2 border-b border-[#1e2129]">
                    <span className="text-[#71717a]">Backend Service:</span>
                    <span className="text-[#ccff00]">Java 17 LTS / Spring Boot 3.2.5</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#1e2129]">
                    <span className="text-[#71717a]">Frontend Service:</span>
                    <span className="text-[#ccff00]">Next.js 14 App Router / React 18</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#1e2129]">
                    <span className="text-[#71717a]">Database Engine:</span>
                    <span className="text-white">MongoDB (Port 27017 / Atlas compatible)</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#1e2129]">
                    <span className="text-[#71717a]">Authentication:</span>
                    <span className="text-white">HMAC-SHA256 JWT / BCrypt</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#1e2129]">
                    <span className="text-[#71717a]">Asset Storage:</span>
                    <span className="text-white">Cloudinary with Base64 Local Fallback</span>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between">
                  <span className="text-xs text-[#71717a]">Logged in as administrator</span>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-2 rounded-xl bg-red-500/10 text-red-400 font-mono text-xs hover:bg-red-500/20"
                  >
                    Terminate Session
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* PROJECT MODAL */}
      {projectModal.open && projectModal.project && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-[#111317] border border-[#20232a] rounded-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto space-y-5 shadow-card">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                {projectModal.project.id ? "Edit Project" : "Add New Project"}
              </h3>
              <button
                onClick={() => setProjectModal({ open: false, project: null })}
                className="text-[#71717a] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={projectModal.project.title || ""}
                  onChange={(e) =>
                    setProjectModal({
                      ...projectModal,
                      project: { ...projectModal.project, title: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Slug (Auto-generated if blank)
                </label>
                <input
                  type="text"
                  value={projectModal.project.slug || ""}
                  onChange={(e) =>
                    setProjectModal({
                      ...projectModal,
                      project: { ...projectModal.project, slug: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  required
                  value={projectModal.project.description || ""}
                  onChange={(e) =>
                    setProjectModal({
                      ...projectModal,
                      project: {
                        ...projectModal.project,
                        description: e.target.value,
                      },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Detailed Architecture Description
                </label>
                <textarea
                  rows={4}
                  value={projectModal.project.detailedDescription || ""}
                  onChange={(e) =>
                    setProjectModal({
                      ...projectModal,
                      project: {
                        ...projectModal.project,
                        detailedDescription: e.target.value,
                      },
                    })
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Technologies (Comma Separated)
                </label>
                <input
                  type="text"
                  value={projectModal.project.technologies?.join(", ") || ""}
                  onChange={(e) =>
                    setProjectModal({
                      ...projectModal,
                      project: {
                        ...projectModal.project,
                        technologies: e.target.value
                          .split(",")
                          .map((t) => t.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                  placeholder="e.g. React, Spring Boot, Java, MongoDB"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                    GitHub URL
                  </label>
                  <input
                    type="text"
                    value={projectModal.project.githubUrl || ""}
                    onChange={(e) =>
                      setProjectModal({
                        ...projectModal,
                        project: {
                          ...projectModal.project,
                          githubUrl: e.target.value,
                        },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                    Live Demo URL
                  </label>
                  <input
                    type="text"
                    value={projectModal.project.liveDemoUrl || ""}
                    onChange={(e) =>
                      setProjectModal({
                        ...projectModal,
                        project: {
                          ...projectModal.project,
                          liveDemoUrl: e.target.value,
                        },
                      })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Project Image URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={projectModal.project.imageUrl || ""}
                    onChange={(e) =>
                      setProjectModal({
                        ...projectModal,
                        project: {
                          ...projectModal.project,
                          imageUrl: e.target.value,
                        },
                      })
                    }
                    placeholder="https://images.unsplash.com/..."
                    className="flex-1 px-4 py-2.5 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white focus:outline-none focus:border-[#ccff00]"
                  />
                  <label className="px-4 py-2.5 rounded-xl bg-[#1e2129] border border-[#282c37] text-xs font-mono text-[#ccff00] cursor-pointer hover:border-[#ccff00] flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, "project")}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="featuredCheck"
                  checked={projectModal.project.featured || false}
                  onChange={(e) =>
                    setProjectModal({
                      ...projectModal,
                      project: {
                        ...projectModal.project,
                        featured: e.target.checked,
                      },
                    })
                  }
                  className="rounded border-[#252830] text-[#ccff00] focus:ring-0"
                />
                <label
                  htmlFor="featuredCheck"
                  className="text-xs font-mono text-white cursor-pointer"
                >
                  Feature this project on homepage
                </label>
              </div>

              <div className="pt-4 border-t border-[#1e2129] flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setProjectModal({ open: false, project: null })}
                  className="px-4 py-2 rounded-xl text-xs font-mono text-[#a1a1aa] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs font-mono uppercase tracking-wider hover:bg-[#bceb00]"
                >
                  Save Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SKILL MODAL */}
      {skillModal.open && skillModal.skill && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-[#111317] border border-[#20232a] rounded-3xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white">
              {skillModal.skill.id ? "Edit Skill" : "Add Skill"}
            </h3>
            <form onSubmit={handleSaveSkill} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Skill Name *
                </label>
                <input
                  type="text"
                  required
                  value={skillModal.skill.name || ""}
                  onChange={(e) =>
                    setSkillModal({
                      ...skillModal,
                      skill: { ...skillModal.skill, name: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Category *
                </label>
                <select
                  value={skillModal.skill.category || "AI & Data Science"}
                  onChange={(e) =>
                    setSkillModal({
                      ...skillModal,
                      skill: { ...skillModal.skill, category: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                >
                  <option value="AI & Data Science">AI & Data Science</option>
                  <option value="Backend & Core">Backend & Core</option>
                  <option value="Frontend">Frontend</option>
                  <option value="Databases & Tools">Databases & Tools</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Display Order
                </label>
                <input
                  type="number"
                  value={skillModal.skill.displayOrder || 1}
                  onChange={(e) =>
                    setSkillModal({
                      ...skillModal,
                      skill: {
                        ...skillModal.skill,
                        displayOrder: parseInt(e.target.value) || 1,
                      },
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setSkillModal({ open: false, skill: null })}
                  className="px-3 py-1.5 text-xs text-[#a1a1aa]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs uppercase"
                >
                  Save Skill
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EXPERIENCE MODAL */}
      {expModal.open && expModal.exp && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-[#111317] border border-[#20232a] rounded-3xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white">
              {expModal.exp.id ? "Edit Experience" : "Add Experience"}
            </h3>
            <form onSubmit={handleSaveExperience} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Company *
                </label>
                <input
                  type="text"
                  required
                  value={expModal.exp.company || ""}
                  onChange={(e) =>
                    setExpModal({
                      ...expModal,
                      exp: { ...expModal.exp, company: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Position *
                </label>
                <input
                  type="text"
                  required
                  value={expModal.exp.position || ""}
                  onChange={(e) =>
                    setExpModal({
                      ...expModal,
                      exp: { ...expModal.exp, position: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                    Start Date *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Aug 2025"
                    value={expModal.exp.startDate || ""}
                    onChange={(e) =>
                      setExpModal({
                        ...expModal,
                        exp: { ...expModal.exp, startDate: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                    End Date
                  </label>
                  <input
                    type="text"
                    placeholder="Present"
                    value={expModal.exp.endDate || ""}
                    onChange={(e) =>
                      setExpModal({
                        ...expModal,
                        exp: { ...expModal.exp, endDate: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={expModal.exp.description || ""}
                  onChange={(e) =>
                    setExpModal({
                      ...expModal,
                      exp: { ...expModal.exp, description: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setExpModal({ open: false, exp: null })}
                  className="px-3 py-1.5 text-xs text-[#a1a1aa]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs uppercase"
                >
                  Save Experience
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* EDUCATION MODAL */}
      {eduModal.open && eduModal.edu && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-lg w-full bg-[#111317] border border-[#20232a] rounded-3xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white">
              {eduModal.edu.id ? "Edit Education" : "Add Education"}
            </h3>
            <form onSubmit={handleSaveEducation} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Institution *
                </label>
                <input
                  type="text"
                  required
                  value={eduModal.edu.institution || ""}
                  onChange={(e) =>
                    setEduModal({
                      ...eduModal,
                      edu: { ...eduModal.edu, institution: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Degree *
                </label>
                <input
                  type="text"
                  required
                  value={eduModal.edu.degree || ""}
                  onChange={(e) =>
                    setEduModal({
                      ...eduModal,
                      edu: { ...eduModal.edu, degree: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Specialization
                </label>
                <input
                  type="text"
                  value={eduModal.edu.specialization || ""}
                  onChange={(e) =>
                    setEduModal({
                      ...eduModal,
                      edu: { ...eduModal.edu, specialization: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                    Start Year
                  </label>
                  <input
                    type="text"
                    value={eduModal.edu.startYear || ""}
                    onChange={(e) =>
                      setEduModal({
                        ...eduModal,
                        edu: { ...eduModal.edu, startYear: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                    End Year
                  </label>
                  <input
                    type="text"
                    value={eduModal.edu.endYear || ""}
                    onChange={(e) =>
                      setEduModal({
                        ...eduModal,
                        edu: { ...eduModal.edu, endYear: e.target.value },
                      })
                    }
                    className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Description / GPA
                </label>
                <textarea
                  rows={2}
                  value={eduModal.edu.description || ""}
                  onChange={(e) =>
                    setEduModal({
                      ...eduModal,
                      edu: { ...eduModal.edu, description: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                ></textarea>
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setEduModal({ open: false, edu: null })}
                  className="px-3 py-1.5 text-xs text-[#a1a1aa]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs uppercase"
                >
                  Save Education
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CERTIFICATION MODAL */}
      {certModal.open && certModal.cert && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-[#111317] border border-[#20232a] rounded-3xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white">
              {certModal.cert.id ? "Edit Certification" : "Add Certification"}
            </h3>
            <form onSubmit={handleSaveCertification} className="space-y-4">
              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={certModal.cert.name || ""}
                  onChange={(e) =>
                    setCertModal({
                      ...certModal,
                      cert: { ...certModal.cert, name: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Issuer *
                </label>
                <input
                  type="text"
                  required
                  value={certModal.cert.issuer || ""}
                  onChange={(e) =>
                    setCertModal({
                      ...certModal,
                      cert: { ...certModal.cert, issuer: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Issue Date *
                </label>
                <input
                  type="text"
                  required
                  value={certModal.cert.issueDate || ""}
                  onChange={(e) =>
                    setCertModal({
                      ...certModal,
                      cert: { ...certModal.cert, issueDate: e.target.value },
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#a1a1aa] uppercase mb-1">
                  Credential URL
                </label>
                <input
                  type="text"
                  value={certModal.cert.credentialUrl || ""}
                  onChange={(e) =>
                    setCertModal({
                      ...certModal,
                      cert: {
                        ...certModal.cert,
                        credentialUrl: e.target.value,
                      },
                    })
                  }
                  className="w-full px-4 py-2 rounded-xl bg-[#16181f] border border-[#252830] text-sm text-white"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setCertModal({ open: false, cert: null })}
                  className="px-3 py-1.5 text-xs text-[#a1a1aa]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#ccff00] text-[#0a0b0d] font-bold text-xs uppercase"
                >
                  Save Certification
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
