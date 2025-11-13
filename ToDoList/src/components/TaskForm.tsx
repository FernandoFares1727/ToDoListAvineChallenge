import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Plus, Save, X } from "lucide-react";

interface Task {
  id?: number;
  title: string;
  description: string;
  dueDate: string;
  isDone: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface TaskFormProps {
  onSubmit: (task: Omit<Task, "id">) => void;
  editingTask: Task | null;
  onCancelEdit: () => void;
}

const TaskForm = ({ onSubmit, editingTask, onCancelEdit }: TaskFormProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [errors, setErrors] = useState<{ title?: string }>({});

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setDueDate(editingTask.dueDate);
    } else {
      setTitle("");
      setDescription("");
      setDueDate("");
    }
  }, [editingTask]);

  const validateForm = () => {
    const newErrors: { title?: string } = {};
    if (!title.trim()) {
      newErrors.title = "Title is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit({
        title: title.trim(),
        description: description.trim(),
        dueDate,
        isDone: editingTask?.isDone || false,
      });
      setTitle("");
      setDescription("");
      setDueDate("");
      setErrors({});
    }
  };

  return (
    <Card className="p-6 shadow-card bg-gradient-card">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title" className="text-foreground font-medium">
            Task Title *
          </Label>
          <Input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title..."
            className={`transition-base ${errors.title ? "border-destructive" : ""}`}
          />
          {errors.title && (
            <p className="text-sm text-destructive">{errors.title}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="description" className="text-foreground font-medium">
            Description
          </Label>
          <Textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add a description (optional)..."
            className="resize-none transition-base"
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="dueDate" className="text-foreground font-medium">
            Due Date
          </Label>
          <Input
            id="dueDate"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="transition-base w-fit"
          />
        </div>

        <div className="flex gap-2 justify-center">
          <Button
            type="submit"
            className="bg-primary hover:bg-primary/90 transition-base"
          >
            {editingTask ? (
              <>
                <Save className="mr-2 h-4 w-4" />
                Update Task
              </>
            ) : (
              <>
                <Plus className="mr-2 h-4 w-4" />
                Add Task
              </>
            )}
          </Button>
          {editingTask && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancelEdit}
              className="transition-base"
            >
              <X className="mr-2 h-4 w-4" />
              Cancel
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
};

export default TaskForm;
