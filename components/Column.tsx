"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { Issue, Status } from "@/lib/types";
import { STATUS_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";
import IssueCard from "./IssueCard";

interface Props {
  status: Status;
  issues: Issue[];
}

export default function Column({ status, issues }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: status });
  const config = STATUS_CONFIG[status];
  const Icon = config.icon;

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex flex-col rounded-lg bg-gray-50 shadow-sm transition-all duration-200",
        "border-2",
        "dark:bg-gray-900",
        isOver ? "border-indigo-400 bg-indigo-50/50 border-dashed dark:border-indigo-500 dark:bg-indigo-950/30" : "border-transparent"
      )}
      style={{
        borderLeftColor: !isOver ? config.color : undefined,
        borderLeftWidth: !isOver ? "4px" : undefined,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 p-4 pb-3">
        <div className="flex items-center gap-2">
          <Icon className="h-5 w-5" style={{ color: config.color }} />
          <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">{config.label}</h2>
        </div>
        <span
          className={cn(
            "flex h-6 min-w-[24px] items-center justify-center rounded-full px-2 text-xs font-medium",
            config.bgColor,
            config.textColor
          )}
        >
          {issues.length}
        </span>
      </div>

      {/* Scrollable content area */}
      <div className="flex-1 space-y-2 overflow-y-auto px-4 pb-4 scrollbar-thin" style={{ maxHeight: "calc(100vh - 280px)" }}>
        <SortableContext items={issues.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          {issues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </SortableContext>

        {/* Empty state */}
        {issues.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Icon className="h-12 w-12 text-gray-300 mb-3 dark:text-gray-700" />
            <p className="text-sm text-gray-400 dark:text-gray-600">No issues</p>
          </div>
        )}
      </div>
    </div>
  );
}
