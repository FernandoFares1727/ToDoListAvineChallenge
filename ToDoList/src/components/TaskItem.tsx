import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Edit2, Trash2, Calendar } from "lucide-react";
import { format } from "date-fns";

interface Task {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  isDone: boolean;
  createdAt?: string;
  updatedAt?: string;
}

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onToggleComplete: (id: number) => void;
  onDelete: (id: number) => void;
}

const TaskItem = ({ task, onEdit, onToggleComplete, onDelete }: TaskItemProps) => {
  const formattedDate = task.dueDate
    ? format(new Date(task.dueDate), "MMM dd, yyyy")
    : null;

  return (
    <Card
      className={`p-4 shadow-card hover:shadow-card-hover transition-base ${
        task.isDone ? "opacity-70" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <h3
              className={`font-semibold text-lg ${
                task.isDone
                  ? "line-through text-muted-foreground"
                  : "text-foreground"
              }`}
            >
              {task.title}
            </h3>
            {task.isDone && (
              <Badge className="bg-success text-success-foreground">
                Completed
              </Badge>
            )}
          </div>

          {task.description && (
            <p
              className={`text-sm ${
                task.isDone ? "text-muted-foreground" : "text-muted-foreground"
              }`}
            >
              {task.description}
            </p>
          )}

          {formattedDate && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{formattedDate}</span>
            </div>
          )}
        </div>

        <div className="flex gap-2">
          <Button
            size="icon"
            variant={task.isDone ? "outline" : "default"}
            onClick={() => onToggleComplete(task.id)}
            className={`transition-base ${
              task.isDone
                ? "border-success text-success"
                : "bg-success hover:bg-success/90 text-success-foreground"
            }`}
            title={task.isDone ? "Mark as incomplete" : "Mark as complete"}
          >
            <Check className="h-4 w-4" />
          </Button>

          <Button
            size="icon"
            variant="outline"
            onClick={() => onEdit(task)}
            className="transition-base hover:bg-accent"
            title="Edit task"
          >
            <Edit2 className="h-4 w-4" />
          </Button>

          <Button
            size="icon"
            variant="outline"
            onClick={() => onDelete(task.id)}
            className="transition-base hover:bg-destructive hover:text-destructive-foreground border-destructive/20 text-destructive"
            title="Delete task"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default TaskItem;
