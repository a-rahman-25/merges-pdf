import { useState, useCallback } from 'react';
import { toast } from 'sonner';

/**
 * Hook that downloads immediately and occasionally asks for a review afterwards.
 * Supports an optional filename parameter passed through triggerDownload.
 */
const REVIEW_ASKED_KEY = 'mergespdf_review_asked_at';
const REVIEW_INTERVAL_MS = 14 * 24 * 60 * 60 * 1000;

export function useReviewBeforeDownload(downloadFn: (filename?: string) => void, toolName?: string) {
  const [showReview, setShowReview] = useState(false);

  // Download right away; never block the file behind a rating dialog.
  // The (optional) rating prompt appears after the download, at most once every 14 days.
  const triggerDownload = useCallback((filename?: unknown) => {
    const name = typeof filename === 'string' && filename.trim() ? filename : undefined;
    downloadFn(name);
    try {
      const last = Number(localStorage.getItem(REVIEW_ASKED_KEY) || 0);
      if (Date.now() - last > REVIEW_INTERVAL_MS) {
        localStorage.setItem(REVIEW_ASKED_KEY, String(Date.now()));
        setTimeout(() => setShowReview(true), 1200);
      }
    } catch { /* storage unavailable: just don't ask */ }
  }, [downloadFn]);

  const handleSkip = useCallback(() => {
    setShowReview(false);
  }, []);

  const handleSubmit = useCallback((rating: number, feedback: string) => {
    setShowReview(false);

    // Store locally
    try {
      const reviews = JSON.parse(localStorage.getItem('mergepdf_reviews') || '[]');
      reviews.push({ rating, feedback, toolName: toolName || 'Unknown', date: new Date().toISOString() });
      localStorage.setItem('mergepdf_reviews', JSON.stringify(reviews));
    } catch { /* ignore */ }

    // Send via email (fire and forget)
    import('@/integrations/supabase/client').then(({ supabase }) => supabase.functions.invoke('send-review-email', {
      body: {
        rating,
        feedback,
        toolName: toolName || 'Unknown Tool',
        date: new Date().toISOString(),
      },
    })).catch(() => { /* silently fail */ });

    toast.success('Thanks for your feedback!');
  }, [toolName]);

  return { showReview, triggerDownload, handleSubmit, handleSkip };
}
