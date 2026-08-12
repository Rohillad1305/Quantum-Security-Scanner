"use client";

import React, { useState } from "react";
import { CheckCircle2, Edit2, User } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MigrationTaskModal } from "@/components/migration/MigrationTask";
import { MigrationTask } from "@/types/migration";
import { formatDate } from "@/lib/utils/dates";

interface MigrationRoadmapProps {
  tasks: MigrationTask[];
  onTaskUpdated?: () => void;
}

export function MigrationRoadmap({ tasks, onTaskUpdated }: MigrationRoadmapProps) {
  const [selectedTask, setSelectedTask] = useState<MigrationTask | null>(null);

  const phaseNames = [
    "Phase 1 - Discovery & Inventory",
    "Phase 2 - Risk Assessment",
    "Phase 3 - High-Priority Pilots",
    "Phase 4 - Enterprise Rollout",
    "Phase 5 - Legacy Retirement",
    "Phase 6 - Continuous Agility",
  ];

  return (
    <div className="space-y-6">
      {/* 6-Phase Roadmap Grid */}
      <div className="space-y-4">
        {phaseNames.map((phase, idx) => {
          const phaseTasks = tasks.filter((t) => t.phase.startsWith(`Phase ${idx + 1}`));
          const completedCount = phaseTasks.filter((t) => t.status === "COMPLETED").length;
          const isAllCompleted = phaseTasks.length > 0 && completedCount === phaseTasks.length;

          return (
            <Card
              key={phase}
              className={`border transition-all shadow-lg ${
                isAllCompleted
                  ? "border-emerald-500/30 bg-slate-900/90"
                  : "border-slate-800 bg-slate-900/80"
              }`}
            >
              <CardHeader className="py-3 px-4 bg-slate-950/60 border-b border-slate-800/80 flex flex-row items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-bold border border-cyan-500/30">
                    {idx + 1}
                  </span>
                  <div>
                    <CardTitle className="text-sm font-semibold text-white">
                      {phase}
                    </CardTitle>
                    <span className="text-[10px] text-slate-400">
                      {completedCount} of {phaseTasks.length} tasks completed
                    </span>
                  </div>
                </div>

                <Badge
                  variant={isAllCompleted ? "low" : completedCount > 0 ? "medium" : "outline"}
                  className="text-[10px]"
                >
                  {isAllCompleted ? "Completed" : completedCount > 0 ? "In Progress" : "Pending"}
                </Badge>
              </CardHeader>

              <CardContent className="p-4">
                {phaseTasks.length === 0 ? (
                  <div className="text-center py-3 text-xs text-slate-500">
                    No active tasks assigned to this phase.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {phaseTasks.map((task) => {
                      const isDone = task.status === "COMPLETED";
                      const isInProgress = task.status === "IN_PROGRESS";

                      return (
                        <div
                          key={task.id}
                          className={`rounded-lg border p-3 text-xs space-y-2.5 transition-all hover:border-slate-700 ${
                            isDone
                              ? "border-emerald-500/30 bg-emerald-950/10"
                              : isInProgress
                              ? "border-cyan-500/30 bg-cyan-950/10"
                              : "border-slate-800 bg-slate-950/60"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-semibold text-slate-200 line-clamp-2">
                              {task.title}
                            </span>
                            <Badge
                              variant={
                                task.priority === "P1"
                                  ? "critical"
                                  : task.priority === "P2"
                                  ? "high"
                                  : "low"
                              }
                              className="text-[9px] uppercase shrink-0"
                            >
                              {task.priority}
                            </Badge>
                          </div>

                          {task.description && (
                            <p className="text-slate-400 text-[11px] line-clamp-2">
                              {task.description}
                            </p>
                          )}

                          <div className="flex items-center justify-between pt-1 border-t border-slate-800/60 text-[10px] text-slate-400">
                            <span className="flex items-center gap-1">
                              <User className="h-3 w-3 text-slate-500" /> {task.owner}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setSelectedTask(task)}
                              className="h-6 px-2 text-[10px] text-cyan-400 hover:bg-cyan-950/40 gap-1"
                            >
                              <Edit2 className="h-2.5 w-2.5" /> Edit
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Task Modal Editor */}
      {selectedTask && (
        <MigrationTaskModal
          task={selectedTask}
          open={!!selectedTask}
          onClose={() => setSelectedTask(null)}
          onTaskUpdated={() => {
            setSelectedTask(null);
            onTaskUpdated?.();
          }}
        />
      )}
    </div>
  );
}
