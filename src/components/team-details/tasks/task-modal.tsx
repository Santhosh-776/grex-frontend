import { useState, useEffect } from "react";
import { Task, TaskStatus, TaskPriority } from "@/types";
import { usePeople } from "@/hooks/use-people";
import { useCreateTask, useUpdateTask } from "@/hooks/use-tasks";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  teamId: string;
  task?: Task; // If provided, we are in Edit mode
  initialStatus?: TaskStatus; // Prefills status if creating from a column
}

export function TaskModal({ isOpen, onClose, teamId, task, initialStatus }: TaskModalProps) {
  const isEdit = !!task;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [assigneeId, setAssigneeId] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("Med");
  const [status, setStatus] = useState<TaskStatus>("todo");
  const [formError, setFormError] = useState("");

  const { data: members = [], isLoading: loadingMembers } = usePeople(teamId);
  const createTaskMutation = useCreateTask(teamId);
  const updateTaskMutation = useUpdateTask(teamId);

  useEffect(() => {
    if (isOpen) {
      if (isEdit && task) {
        setTitle(task.title);
        setDescription(task.description || "");
        // Format ISO date to YYYY-MM-DD for the input type="date"
        const d = new Date(task.dueDate);
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");
        setDueDate(`${yyyy}-${mm}-${dd}`);
        setAssigneeId(task.userId);
        setPriority(task.priority);
        setStatus(task.status);
      } else {
        setTitle("");
        setDescription("");
        // Set default due date to tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const yyyy = tomorrow.getFullYear();
        const mm = String(tomorrow.getMonth() + 1).padStart(2, "0");
        const dd = String(tomorrow.getDate()).padStart(2, "0");
        setDueDate(`${yyyy}-${mm}-${dd}`);
        setAssigneeId("");
        setPriority("Med");
        setStatus(initialStatus || "todo");
      }
      setFormError("");
    }
  }, [isOpen, isEdit, task, initialStatus]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!title.trim()) {
      setFormError("Title is required.");
      return;
    }
    if (!assigneeId) {
      setFormError("Please assign this task to a team member.");
      return;
    }
    if (!dueDate) {
      setFormError("Due date is required.");
      return;
    }

    const payload = {
      title,
      description: description.trim() || null,
      dueDate: new Date(dueDate).toISOString(),
      userId: assigneeId,
      priority,
      status,
    };

    const action = isEdit && task
      ? updateTaskMutation.mutateAsync({ taskId: task.id, payload })
      : createTaskMutation.mutateAsync(payload);

    action
      .then(() => {
        onClose();
      })
      .catch((err: any) => {
        setFormError(err.response?.data?.message || err.message || "Something went wrong.");
      });
  };

  const isSaving = createTaskMutation.isPending || updateTaskMutation.isPending;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-primary-container/20 backdrop-blur-[8px]"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-surface-container-lowest w-1/3 rounded-xl shadow-[0_4px_24px_rgba(26,48,43,0.08)] border border-surface-variant flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 z-10">

        {/* Header */}
        <div className="px-md py-sm border-b border-surface-variant flex items-center justify-between bg-surface-bright">
          <h2 className="font-headline-md text-headline-md text-on-surface">
            {isEdit ? "Edit Task" : "Create New Task"}
          </h2>
          <Button
            variant="unstyled"
            size="none"
            onClick={onClose}
            className="text-on-surface-variant hover:text-on-surface transition-colors p-2 rounded-full hover:bg-surface-container-low focus:outline-none"
          >
            <span className="material-symbols-outlined">close</span>
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col overflow-hidden">
          {/* Body */}
          <div className="p-md space-y-md overflow-y-auto max-h-[70vh]">
            {formError && (
              <div className="p-sm bg-error-container text-on-error-container text-body-sm rounded-lg flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">error</span>
                {formError}
              </div>
            )}

            {/* Title */}
            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-on-surface block" htmlFor="task-title">
                Task Title <span className="text-error">*</span>
              </label>
              <input
                id="task-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Design user feedback flow"
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-sm py-2 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-on-surface block" htmlFor="task-desc">
                Description
              </label>
              <textarea
                id="task-desc"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide a detailed breakdown of the task..."
                rows={3}
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-sm py-2 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {/* Assignee */}
              <div className="space-y-xs">
                <label className="font-label-md text-label-md text-on-surface block" htmlFor="task-assignee">
                  Assign To <span className="text-error">*</span>
                </label>
                <select
                  id="task-assignee"
                  value={assigneeId}
                  onChange={(e) => setAssigneeId(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-sm py-2 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  required
                >
                  <option value="" disabled>Select a team member</option>
                  {loadingMembers ? (
                    <option disabled>Loading members...</option>
                  ) : (
                    members.map((m) => (
                      <option key={m.userId} value={m.userId}>
                        {m.user?.name || "Unknown User"} ({m.role})
                      </option>
                    ))
                  )}
                </select>
              </div>

              {/* Due Date */}
              <div className="space-y-xs">
                <label className="font-label-md text-label-md text-on-surface block" htmlFor="task-duedate">
                  Due Date <span className="text-error">*</span>
                </label>
                <input
                  id="task-duedate"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-sm py-2 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {/* Priority */}
              <div className="space-y-xs">
                <label className="font-label-md text-label-md text-on-surface block">
                  Priority
                </label>
                <div className="flex gap-2 bg-surface-container-low p-1 rounded-lg border border-outline-variant">
                  {(["Low", "Med", "High"] as TaskPriority[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={cn(
                        "flex-1 py-1 text-center font-label-md text-label-sm rounded transition-all",
                        priority === p
                          ? p === "High"
                            ? "bg-primary-container text-on-primary-container shadow-sm"
                            : p === "Med"
                              ? "bg-secondary-container text-on-secondary-container shadow-sm"
                              : "bg-surface-container-highest text-on-surface shadow-sm"
                          : "text-on-surface-variant hover:text-on-surface"
                      )}
                    >
                      {p === "Med" ? "Medium" : p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status */}
              <div className="space-y-xs">
                <label className="font-label-md text-label-md text-on-surface block" htmlFor="task-status">
                  Status
                </label>
                <select
                  id="task-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TaskStatus)}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-sm py-2 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="review">Review</option>
                  <option value="done">Done</option>
                </select>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="px-md py-sm border-t border-surface-variant flex items-center justify-end gap-sm bg-surface-bright">
            <Button
              type="button"
              variant="unstyled"
              size="none"
              onClick={onClose}
              disabled={isSaving}
              className="px-4 py-2 hover:bg-surface-container-low rounded-lg font-label-md text-label-md text-on-surface-variant transition-colors"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              size="none"
              disabled={isSaving}
              className="px-6 py-2 rounded-lg font-label-md  hover:bg-on-primary-fixed-variant transition-all"
            >
              {isSaving ? "Saving..." : isEdit ? "Save Changes" : "Create Task"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
