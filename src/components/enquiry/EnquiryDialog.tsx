"use client";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";
import EnquiryForm from "@/components/EnquiryForm";

interface EnquiryDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function EnquiryDialog({ open, onOpenChange }: EnquiryDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            {/* Reduced to 5xl (1024px) for a more balanced and professional width */}
            <DialogContent className="sm:max-w-5xl p-0 bg-transparent border-none shadow-none ring-0 focus-visible:ring-0 overflow-visible [&_.container]:max-w-none">
                <DialogHeader className="sr-only">
                    <DialogTitle>Support Inquiry</DialogTitle>
                    <DialogDescription>
                        Complete the form below to request professional or specialized support.
                    </DialogDescription>
                </DialogHeader>
                <div className="w-full">
                    <EnquiryForm />
                </div>
            </DialogContent>
        </Dialog>
    );
}
