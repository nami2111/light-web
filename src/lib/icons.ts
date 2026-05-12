import {
  createIcons,
  Zap,
  Shield,
  Code,
  Send,
  User,
  Mail,
  Quote,
  ArrowRight,
  Sparkles,
} from "lucide";

const iconMap = {
  Zap,
  Shield,
  Code,
  Send,
  User,
  Mail,
  Quote,
  ArrowRight,
  Sparkles,
};

export function initIcons(): void {
  createIcons({ icons: iconMap });
}
