import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Dispatch, ReactNode, SetStateAction } from "react";

interface ModalLayoutProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  children: ReactNode;
}

// className="glass-panel relative p-10 flex flex-col z-50"

// " bg-[#081425] [&>button]:hidden p-0
// glass-morphism  overflow-hidden overflow-y-auto"

export function ModalLayout({ open, setOpen, children }: ModalLayoutProps) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="w-full max-w-md rounded-2xl min-h-[60vh] h-fit max-h-[90vh] glass-panel border-white/10 
      [&>button]:hidden  bg-surface-container-low text-on-surface z-50 p-8"
      >
        {children}
      </DialogContent>
      <DialogTrigger />
    </Dialog>
  );
}
