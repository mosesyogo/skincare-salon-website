"use client";

import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const ModalVideo = () => {
  return (
    <Dialog>
      <DialogTrigger className="flex items-center gap-4 cursor-pointer">
        <span className="w-[58px] h-[58px] bg-white rounded-full flex items-center justify-center shadow-2xl shadow-accent">
          <Image src="/assets/home/play.svg" width={36} height={36} alt="" />
        </span>
        <span className="text-lg font-primary">Watch Video</span>
      </DialogTrigger>

      <DialogContent>
        <DialogTitle className="sr-only">Watch video</DialogTitle>
        <div className="relative aspect-video w-full min-w-0">
          <iframe
            className="absolute inset-0 h-full w-full"
            src="https://www.youtube.com/embed/Er5a7snyQKM?mute=1"
            title="Facial massage video"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ModalVideo;