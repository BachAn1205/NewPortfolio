import type React from "react";
import { ReviewSystem } from "../../../packages/review-system/src/index";
import { portfolioPromptConfig, supabaseReviewActions } from "../../lib/reviewActions";
import { isSupabaseConfigured } from "../../lib/supabase";

const DARK_REVIEW_VARS = {
  "--rs-card": "#0D0D10",
  "--rs-btn-ink": "#E9E7E2",
} as React.CSSProperties;

export function AppReviewWidget() {
  return (
    <div style={DARK_REVIEW_VARS} className="contents">
      <ReviewSystem
        actions={supabaseReviewActions}
        language="vi"
        isDevMode={true}
        promptConfig={portfolioPromptConfig}
        storageKeyPrefix="newportfolio_review"
        defaultSender="reviewer"
        footerNote={
          isSupabaseConfigured
            ? "Đồng bộ trực tiếp với Supabase · Bôi đen chữ bất kỳ để góp ý"
            : "Lưu cục bộ (localStorage) · Bôi đen chữ bất kỳ để góp ý"
        }
        theme={{
          accent: "#6B7CFF",
          accentHover: "#5667EB",
          accentText: "#6B7CFF",
          surface: "#050506",
          ink: "#E9E7E2",
          muted: "#7C7C84",
          highlightBg: "#6B7CFF",
        }}
      />
    </div>
  );
}
