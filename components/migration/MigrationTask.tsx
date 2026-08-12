"use client";

import React, { useState } from "react";
import { Dialog, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { MigrationTask, TaskPriority } from "@/types/migration";
import { MigrationStatus } from "@/types/asset";

interface MigrationTaskModalProps {
  task: MigrationTask;
  open: boolean;
  onClose: () => void;
  onTaskUpdated?: () => void;
}

export function MigrationTaskModal({
  task,
  open,
  onClose,
  onTaskUpdated,
}: MigrationTaskModalProps) {
  const [status, setStatus] = useState<MigrationStatus>(task.status);
  const [owner, setOwner] = useState(task.owner);
  const [actualHours, setActualHours] = useState(task.actualHours || task.estimatedHours);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSave() {
    setIsSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/migrations/tasks/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          owner,
          actualHours: Number(actualHours),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to update task");
      }

      onTaskUpdated?.();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogHeader>
        <DialogTitle className="text-base text-slate-100">{task.title}</DialogTitle>
        <DialogDescription>{task.phase}</DialogDescription>
      </DialogHeader>

      <div className="space-y-4 text-xs">
        {error && (
          <div className="rounded-lg border border-red-500/40 bg-red-950/20 p-3 text-red-400">
            {error}
          </div>
        )}

        {task.description && (
          <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3 text-slate-300">
            {task.description}
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium">Task Status</label>
            <Select
              value={status}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              onChange={(e) => setStatus(e.target.value as any)}
            >
              <option value="NOT_STARTED">Not Started</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
              <option value="BLOCKED">Blocked</option>
            </Select>
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium">Assigned Lead / Team</label>
            <Input
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              placeholder="e.g. SecOps Lead"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium">Actual Hours Spent</label>
            <Input
              type="number"
              value={actualHours}
              onChange={(e) => setActualHours(Number(e.target.value))}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-medium">Estimated Hours</label>
            <Input value={task.estimatedHours} disabled className="opacity-60" />
          </div>
        </div>
      </div>

      <DialogFooter className="flex justify-end gap-2">
        <Button variant="outline" size="sm" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="quantum"
          size="sm"
          onClick={handleSave}
          disabled={isSaving}
        >
          {isSaving ? "Saving..." : "Save Changes"}
        </Button>
      </DialogFooter>
    </Dialog>
  );
}
