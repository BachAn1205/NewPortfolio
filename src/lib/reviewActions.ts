import { generateReviewPrompt } from "../../packages/review-system/src/core/prompt-generator";
import type {
  CreateReviewInput,
  DeleteReviewResult,
  GeneratePromptInput,
  GetReviewsResult,
  MutationReviewResult,
  ReviewActions,
  ReviewItem,
  ReviewPromptConfig,
  ReviewStatus,
  SmartPromptResult,
} from "../../packages/review-system/src/types";
import { supabase } from "./supabase";

const STORAGE_KEY = "newportfolio_reviews_v1";

interface SupabaseReviewRow {
  id: string;
  content: string;
  sender: string;
  status: string;
  selected_text: string | null;
  page_path: string;
  created_at: string;
  updated_at: string;
}

function mapRowToReviewItem(row: SupabaseReviewRow): ReviewItem {
  return {
    id: row.id,
    content: row.content,
    sender: row.sender,
    status: row.status,
    selectedText: row.selected_text,
    pagePath: row.page_path,
    createdAt: row.created_at,
  };
}

export const portfolioPromptConfig: ReviewPromptConfig = {
  projectName: "new-portfolio",
  frameworkHint: "Vite + React + TypeScript + Tailwind CSS",
  designGuidelines:
    "Voidfolio dark theme (#050506 void, #0D0D10 carbon, #1D1D22 line, #7C7C84 dim, #E9E7E2 bone, #6B7CFF accent). Fonts: Anybody, Inter, Fragment Mono.",
  verifyCommand: "npm run build",
  sections: {
    hero: {
      sectionId: "hero",
      componentFile: "src/pages/HomePage.tsx",
      labelVi: "Hero & VoidExposure",
      labelEn: "Hero Section",
    },
    index: {
      sectionId: "index",
      componentFile: "src/pages/HomePage.tsx",
      labelVi: "Bảng chỉ mục (Index Sheet)",
      labelEn: "Index Sheet",
    },
    statement: {
      sectionId: "statement",
      componentFile: "src/pages/HomePage.tsx",
      labelVi: "Tuyên ngôn (Statement)",
      labelEn: "Practice Statement",
    },
    work: {
      sectionId: "work",
      componentFile: "src/pages/HomePage.tsx",
      labelVi: "Dự án nổi bật (Selected Work)",
      labelEn: "Selected Work",
    },
    "contact-sheet": {
      sectionId: "contact-sheet",
      componentFile: "src/pages/HomePage.tsx",
      labelVi: "Cuộn phim (Film Strip)",
      labelEn: "Contact Sheet",
    },
    practice: {
      sectionId: "practice",
      componentFile: "src/pages/HomePage.tsx",
      labelVi: "Lưới 4 lĩnh vực (Grid Floor)",
      labelEn: "Four Ways In",
    },
    since: {
      sectionId: "since",
      componentFile: "src/pages/HomePage.tsx",
      labelVi: "Cột mốc năm (Year Odometer)",
      labelEn: "Timeline",
    },
    lab: {
      sectionId: "lab",
      componentFile: "src/pages/HomePage.tsx",
      labelVi: "Phòng thí nghiệm (Lab)",
      labelEn: "Lab",
    },
    record: {
      sectionId: "record",
      componentFile: "src/pages/HomePage.tsx",
      labelVi: "Thành tích & Giải thưởng (Honors & Record)",
      labelEn: "Honors & Record",
    },
    now: {
      sectionId: "now",
      componentFile: "src/pages/HomePage.tsx",
      labelVi: "Hiện tại (Now · Lisbon)",
      labelEn: "Now",
    },
    contact: {
      sectionId: "contact",
      componentFile: "src/pages/HomePage.tsx",
      labelVi: "Liên hệ (Contact)",
      labelEn: "Contact",
    },
  },
};

function readLocalAll(): ReviewItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalAll(items: ReviewItem[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export const supabaseReviewActions: ReviewActions = {
  async getReviews(pagePath?: string): Promise<GetReviewsResult> {
    if (!supabase) {
      const all = readLocalAll().sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      const pages = Array.from(new Set(all.map((r) => r.pagePath || "/"))).sort();
      const filtered =
        pagePath && pagePath !== "all"
          ? all.filter((r) => (r.pagePath || "/") === pagePath)
          : all;
      return {
        success: true,
        reviews: filtered,
        pages,
        counts: {
          total: filtered.length,
          pending: filtered.filter((r) => r.status !== "Đã sửa").length,
          resolved: filtered.filter((r) => r.status === "Đã sửa").length,
        },
      };
    }

    const { data: allRows, error } = await supabase
      .from("reviews")
      .select("id, content, sender, status, selected_text, page_path, created_at, updated_at")
      .order("created_at", { ascending: false });

    if (error) {
      return {
        success: false,
        reviews: [],
        pages: [],
        counts: { total: 0, pending: 0, resolved: 0 },
        error: error.message,
      };
    }

    const all = (allRows as SupabaseReviewRow[]).map(mapRowToReviewItem);
    const pages = Array.from(new Set(all.map((r) => r.pagePath || "/"))).sort();
    const filtered =
      pagePath && pagePath !== "all"
        ? all.filter((r) => (r.pagePath || "/") === pagePath)
        : all;

    return {
      success: true,
      reviews: filtered,
      pages,
      counts: {
        total: filtered.length,
        pending: filtered.filter((r) => r.status !== "Đã sửa").length,
        resolved: filtered.filter((r) => r.status === "Đã sửa").length,
      },
    };
  },

  async createReview(data: CreateReviewInput): Promise<MutationReviewResult> {
    const trimmed = data.content.trim();
    if (!trimmed) {
      return { success: false, error: "Nội dung nhận xét không được để trống." };
    }

    if (!supabase) {
      const item: ReviewItem = {
        id:
          typeof crypto !== "undefined" && "randomUUID" in crypto
            ? crypto.randomUUID()
            : `rev_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        content: trimmed,
        sender: data.sender.trim() || "reviewer",
        status: "Chưa sửa",
        selectedText: data.selectedText?.trim() || null,
        pagePath: data.pagePath || "/",
        createdAt: new Date().toISOString(),
      };
      const all = readLocalAll();
      all.unshift(item);
      writeLocalAll(all);
      return { success: true, review: item };
    }

    const { data: inserted, error } = await supabase
      .from("reviews")
      .insert({
        content: trimmed,
        sender: data.sender.trim() || "reviewer",
        status: "Chưa sửa",
        selected_text: data.selectedText?.trim() || null,
        page_path: data.pagePath || "/",
      })
      .select("id, content, sender, status, selected_text, page_path, created_at, updated_at")
      .single();

    if (error || !inserted) {
      return { success: false, error: error?.message || "Không thể lưu nhận xét." };
    }

    return {
      success: true,
      review: mapRowToReviewItem(inserted as SupabaseReviewRow),
    };
  },

  async updateReviewStatus(
    id: string,
    status: ReviewStatus
  ): Promise<MutationReviewResult> {
    if (!supabase) {
      const all = readLocalAll();
      const idx = all.findIndex((r) => r.id === id);
      if (idx === -1) {
        return { success: false, error: "Không tìm thấy nhận xét." };
      }
      const updated: ReviewItem = { ...all[idx], status };
      all[idx] = updated;
      writeLocalAll(all);
      return { success: true, review: updated };
    }

    const { data: updated, error } = await supabase
      .from("reviews")
      .update({ status })
      .eq("id", id)
      .select("id, content, sender, status, selected_text, page_path, created_at, updated_at")
      .single();

    if (error || !updated) {
      return { success: false, error: error?.message || "Không thể cập nhật trạng thái." };
    }

    return {
      success: true,
      review: mapRowToReviewItem(updated as SupabaseReviewRow),
    };
  },

  async deleteReview(id: string): Promise<DeleteReviewResult> {
    if (!supabase) {
      const all = readLocalAll();
      writeLocalAll(all.filter((r) => r.id !== id));
      return { success: true };
    }

    const { error } = await supabase.from("reviews").delete().eq("id", id);
    if (error) {
      return { success: false, error: error.message };
    }
    return { success: true };
  },

  async generateSmartPrompt(input: GeneratePromptInput): Promise<SmartPromptResult> {
    const generated = generateReviewPrompt(input, portfolioPromptConfig);
    return {
      success: true,
      prompt: generated.prompt,
      source: "builtin",
      analysis: generated.analysis,
      locator: generated.locator,
    };
  },
};

export const localReviewActions = supabaseReviewActions;
