import { useState, useEffect } from "react";
import Header from "@/components/Header";
import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

const API_URL = "https://localhost:7041/api/tasks";

interface Task {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  isDone: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const Index = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  // Fetch tasks from API
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("Failed to fetch tasks");
      }
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      toast({
        title: "Error",
        description: "Failed to load tasks. Please check if the API is running.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Create or update task
  const handleSubmit = async (taskData: Omit<Task, "id">) => {
    try {
      if (editingTask) {
        // Update existing task
        const response = await fetch(`${API_URL}/${editingTask.id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ ...taskData, id: editingTask.id }),
        });

        if (!response.ok) {
          throw new Error("Failed to update task");
        }

        toast({
          title: "Success",
          description: "Task updated successfully!",
        });
        setEditingTask(null);
      } else {
        // Create new task
        const response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(taskData),
        });

        if (!response.ok) {
          throw new Error("Failed to create task");
        }

        toast({
          title: "Success",
          description: "Task created successfully!",
        });
      }

      fetchTasks();
      // Don't close dialog automatically - user might want to add more tasks
    } catch (error) {
      console.error("Error saving task:", error);
      toast({
        title: "Error",
        description: "Failed to save task. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Toggle task completion
  const handleToggleComplete = async (id: number) => {
    try {
      const task = tasks.find((t) => t.id === id);
      if (!task) return;

      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...task, isDone: !task.isDone }),
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      fetchTasks();
      toast({
        title: "Success",
        description: task.isDone
          ? "Task marked as incomplete"
          : "Task marked as complete!",
      });
    } catch (error) {
      console.error("Error toggling task:", error);
      toast({
        title: "Error",
        description: "Failed to update task status.",
        variant: "destructive",
      });
    }
  };

  // Delete task
  const handleDelete = async (id: number) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      fetchTasks();
      toast({
        title: "Success",
        description: "Task deleted successfully!",
      });
    } catch (error) {
      console.error("Error deleting task:", error);
      toast({
        title: "Error",
        description: "Failed to delete task. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header onAddTask={() => setIsDialogOpen(true)} />
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>
              {editingTask ? "Edit Task" : "Add New Task"}
            </DialogTitle>
          </DialogHeader>
          <TaskForm
            onSubmit={handleSubmit}
            editingTask={editingTask}
            onCancelEdit={() => {
              setEditingTask(null);
              setIsDialogOpen(false);
            }}
          />
        </DialogContent>
      </Dialog>

      <main className="container mx-auto px-4 max-w-4xl h-full">
        <ScrollArea className="h-full py-8">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
          ) : (
            <TaskList
              tasks={tasks}
              onEdit={(task) => {
                setEditingTask(task);
                setIsDialogOpen(true);
              }}
              onToggleComplete={handleToggleComplete}
              onDelete={handleDelete}
            />
          )}
        </ScrollArea>
      </main>
    </div>
  );
};

export default Index;
