import api from "./api";
import {
  ApiResponse,
  Profile,
  Skill,
  Project,
  Experience,
  Education,
  Certification,
  ContactMessage,
  DashboardStats,
} from "../types";

export const portfolioService = {
  // Profile
  async getProfile(): Promise<Profile> {
    const res = await api.get<ApiResponse<Profile>>("/profile");
    return res.data.data;
  },

  async updateProfile(profile: Partial<Profile>): Promise<Profile> {
    const res = await api.put<ApiResponse<Profile>>("/admin/profile", profile);
    return res.data.data;
  },

  // Skills
  async getSkills(category?: string): Promise<Skill[]> {
    const params = category ? { category } : {};
    const res = await api.get<ApiResponse<Skill[]>>("/skills", { params });
    return res.data.data;
  },

  async createSkill(skill: Partial<Skill>): Promise<Skill> {
    const res = await api.post<ApiResponse<Skill>>("/admin/skills", skill);
    return res.data.data;
  },

  async updateSkill(id: string, skill: Partial<Skill>): Promise<Skill> {
    const res = await api.put<ApiResponse<Skill>>(`/admin/skills/${id}`, skill);
    return res.data.data;
  },

  async deleteSkill(id: string): Promise<void> {
    await api.delete(`/admin/skills/${id}`);
  },

  // Projects
  async getProjects(): Promise<Project[]> {
    const res = await api.get<ApiResponse<Project[]>>("/projects");
    return res.data.data;
  },

  async getFeaturedProjects(): Promise<Project[]> {
    const res = await api.get<ApiResponse<Project[]>>("/projects/featured");
    return res.data.data;
  },

  async getProjectBySlug(slug: string): Promise<Project> {
    const res = await api.get<ApiResponse<Project>>(`/projects/${slug}`);
    return res.data.data;
  },

  async createProject(project: Partial<Project>): Promise<Project> {
    const res = await api.post<ApiResponse<Project>>("/admin/projects", project);
    return res.data.data;
  },

  async updateProject(id: string, project: Partial<Project>): Promise<Project> {
    const res = await api.put<ApiResponse<Project>>(`/admin/projects/${id}`, project);
    return res.data.data;
  },

  async deleteProject(id: string): Promise<void> {
    await api.delete(`/admin/projects/${id}`);
  },

  // Experience
  async getExperience(): Promise<Experience[]> {
    const res = await api.get<ApiResponse<Experience[]>>("/experience");
    return res.data.data;
  },

  async createExperience(exp: Partial<Experience>): Promise<Experience> {
    const res = await api.post<ApiResponse<Experience>>("/admin/experience", exp);
    return res.data.data;
  },

  async updateExperience(id: string, exp: Partial<Experience>): Promise<Experience> {
    const res = await api.put<ApiResponse<Experience>>(`/admin/experience/${id}`, exp);
    return res.data.data;
  },

  async deleteExperience(id: string): Promise<void> {
    await api.delete(`/admin/experience/${id}`);
  },

  // Education
  async getEducation(): Promise<Education[]> {
    const res = await api.get<ApiResponse<Education[]>>("/education");
    return res.data.data;
  },

  async createEducation(edu: Partial<Education>): Promise<Education> {
    const res = await api.post<ApiResponse<Education>>("/admin/education", edu);
    return res.data.data;
  },

  async updateEducation(id: string, edu: Partial<Education>): Promise<Education> {
    const res = await api.put<ApiResponse<Education>>(`/admin/education/${id}`, edu);
    return res.data.data;
  },

  async deleteEducation(id: string): Promise<void> {
    await api.delete(`/admin/education/${id}`);
  },

  // Certifications
  async getCertifications(): Promise<Certification[]> {
    const res = await api.get<ApiResponse<Certification[]>>("/certifications");
    return res.data.data;
  },

  async createCertification(cert: Partial<Certification>): Promise<Certification> {
    const res = await api.post<ApiResponse<Certification>>("/admin/certifications", cert);
    return res.data.data;
  },

  async updateCertification(id: string, cert: Partial<Certification>): Promise<Certification> {
    const res = await api.put<ApiResponse<Certification>>(`/admin/certifications/${id}`, cert);
    return res.data.data;
  },

  async deleteCertification(id: string): Promise<void> {
    await api.delete(`/admin/certifications/${id}`);
  },

  // Contact
  async sendContactMessage(payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
    botField?: string;
  }): Promise<ContactMessage> {
    const res = await api.post<ApiResponse<ContactMessage>>("/contact", payload);
    return res.data.data;
  },

  // Messages (Admin)
  async getMessages(): Promise<ContactMessage[]> {
    const res = await api.get<ApiResponse<ContactMessage[]>>("/admin/messages");
    return res.data.data;
  },

  async markMessageAsRead(id: string): Promise<ContactMessage> {
    const res = await api.patch<ApiResponse<ContactMessage>>(`/admin/messages/${id}/read`);
    return res.data.data;
  },

  async deleteMessage(id: string): Promise<void> {
    await api.delete(`/admin/messages/${id}`);
  },

  // Dashboard Stats (Admin)
  async getDashboardStats(): Promise<DashboardStats> {
    const res = await api.get<ApiResponse<DashboardStats>>("/admin/dashboard/stats");
    return res.data.data;
  },

  // Cloudinary / Asset Upload (Admin)
  async uploadFile(file: File, folder: string = "general"): Promise<string> {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    const res = await api.post<ApiResponse<{ url: string }>>("/admin/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data.data.url;
  },
};
