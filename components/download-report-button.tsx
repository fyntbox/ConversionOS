"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface DownloadReportButtonProps {
  data: any;
  filename: string;
  variant?: "outline" | "ghost" | "default" | "secondary";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
  showText?: boolean;
}

export function DownloadReportButton({
  data,
  filename,
  variant = "default",
  size = "sm",
  className,
  showText = true,
}: DownloadReportButtonProps) {
  const downloadReport = () => {
    if (!data) return;
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchorNode = document.createElement("a");
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `${filename}.json`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={(e) => {
        e.stopPropagation();
        downloadReport();
      }}
    >
      <Download className={showText ? "mr-2 h-4 w-4" : "h-4 w-4"} />
      {showText && "Download JSON"}
    </Button>
  );
}
