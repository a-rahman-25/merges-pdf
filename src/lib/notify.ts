// Small adapter so a few older components can keep the shadcn `toast({ title, ... })`
// call style while using sonner, which is already loaded. This keeps the Radix
// toast library out of the main bundle.
import { toast as sonner } from 'sonner';

interface ToastArgs {
  title: string;
  description?: string;
  variant?: 'default' | 'destructive';
}

export const toast = ({ title, description, variant }: ToastArgs) =>
  variant === 'destructive' ? sonner.error(title, { description }) : sonner.success(title, { description });

export const useToast = () => ({ toast });
