import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Linkedin, Mail, Phone } from "lucide-react";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const PHONE_DISPLAY = "054-217-2796";
const PHONE_TEL = "0542172796";
const EMAIL = "Shilopaz5@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/shilopaz/";

export function ContactModal({ open, onOpenChange }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold tracking-tight">
            Contact me
          </DialogTitle>
        </DialogHeader>
        <div className="mt-4 flex flex-col gap-3">
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-xl border border-border px-4 py-3 hover:bg-secondary transition-colors"
          >
            <Linkedin className="size-5 shrink-0" />
            <span className="font-medium">LinkedIn</span>
            <span className="ml-auto text-sm text-muted-foreground">/in/shilopaz</span>
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="flex items-center gap-4 rounded-xl border border-border px-4 py-3 hover:bg-secondary transition-colors"
          >
            <Mail className="size-5 shrink-0" />
            <span className="font-medium">Email</span>
            <span className="ml-auto text-sm text-muted-foreground truncate">{EMAIL}</span>
          </a>
          <a
            href={`tel:${PHONE_TEL}`}
            className="flex items-center gap-4 rounded-xl border border-border px-4 py-3 hover:bg-secondary transition-colors"
          >
            <Phone className="size-5 shrink-0" />
            <span className="font-medium">Phone</span>
            <span className="ml-auto hidden sm:inline text-sm text-muted-foreground">
              {PHONE_DISPLAY}
            </span>
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}