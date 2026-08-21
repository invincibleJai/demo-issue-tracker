"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import type { Issue } from "@/lib/types";
import { STATUS_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface Props {
  issue: Issue;
}

export default function IssueCard({ issue }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: issue.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const statusConfig = STATUS_CONFIG[issue.status];
  const createdDate = new Date(issue.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group relative rounded-lg border bg-white p-3 shadow-sm transition-all duration-150",
        "hover:-translate-y-0.5 hover:shadow-md",
        "dark:bg-gray-800 dark:border-gray-700",
        isDragging && "opacity-60 shadow-2xl rotate-1 scale-105 cursor-grabbing",
        !isDragging && "cursor-grab"
      )}
      {...attributes}
      {...listeners}
    >
      {/* Drag handle */}
      <div className="absolute left-2 top-3 opacity-0 transition-opacity group-hover:opacity-40">
        <GripVertical className="h-4 w-4 text-gray-400 dark:text-gray-600" />
      </div>

      {/* Content */}
      <div className="pl-4">
        <h3 className="text-sm font-medium text-gray-900 leading-snug mb-2 dark:text-gray-100">
          {issue.title}
        </h3>

        {issue.description && (
          <p className="text-xs text-gray-500 mb-2 line-clamp-2 dark:text-gray-400">
            {issue.description}
          </p>
        )}

        {/* Metadata row */}
        <div className="flex items-center gap-2 text-xs text-gray-400 dark:text-gray-500">
          <div className="flex items-center gap-1.5">
            <div
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: statusConfig.color }}
            />
            <span>{statusConfig.label}</span>
          </div>
          <span>•</span>
          <span>{createdDate}</span>
        </div>
      </div>
    </div>
  );
}
