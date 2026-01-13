import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, GraduationCap } from "lucide-react";
import { StudentTable } from "@/components/StudentTable";
import { StudentDialog } from "@/components/StudentDialog";
import { DeleteConfirmDialog } from "@/components/DeleteConfirmDialog";
import { Student } from "@/types/student";
import { useToast } from "@/hooks/use-toast";

const initialStudents: Student[] = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@school.edu",
    grade: "Grade 10",
    enrollmentDate: "2024-09-01",
  },
  {
    id: "2",
    name: "Bob Smith",
    email: "bob@school.edu",
    grade: "Grade 11",
    enrollmentDate: "2023-09-01",
  },
  {
    id: "3",
    name: "Carol Davis",
    email: "carol@school.edu",
    grade: "Grade 9",
    enrollmentDate: "2024-09-01",
  },
];

const Index = () => {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [searchQuery, setSearchQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const { toast } = useToast();

  const filteredStudents = useMemo(() => {
    if (!searchQuery) return students;
    const query = searchQuery.toLowerCase();
    return students.filter(
      (student) =>
        student.name.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.grade.toLowerCase().includes(query)
    );
  }, [students, searchQuery]);

  const handleSave = (data: Omit<Student, "id"> & { id?: string }) => {
    if (data.id) {
      setStudents((prev) =>
        prev.map((s) => (s.id === data.id ? { ...s, ...data } as Student : s))
      );
      toast({
        title: "Student updated",
        description: `${data.name} has been updated successfully.`,
      });
    } else {
      const newStudent: Student = {
        ...data,
        id: crypto.randomUUID(),
      };
      setStudents((prev) => [...prev, newStudent]);
      toast({
        title: "Student added",
        description: `${data.name} has been added successfully.`,
      });
    }
    setSelectedStudent(null);
  };

  const handleEdit = (student: Student) => {
    setSelectedStudent(student);
    setDialogOpen(true);
  };

  const handleDeleteClick = (student: Student) => {
    setSelectedStudent(student);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedStudent) {
      setStudents((prev) => prev.filter((s) => s.id !== selectedStudent.id));
      toast({
        title: "Student deleted",
        description: `${selectedStudent.name} has been removed.`,
      });
      setSelectedStudent(null);
    }
  };

  const handleAddNew = () => {
    setSelectedStudent(null);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-5xl px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">
              Student Management
            </h1>
          </div>
          <p className="text-muted-foreground">
            Manage your students with ease
          </p>
        </div>

        {/* Actions Bar */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search students..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button onClick={handleAddNew} className="gap-2 w-full sm:w-auto">
            <Plus className="h-4 w-4" />
            Add Student
          </Button>
        </div>

        {/* Stats */}
        <div className="mb-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="rounded-lg border bg-card p-4">
            <p className="text-sm text-muted-foreground">Total Students</p>
            <p className="text-2xl font-bold text-foreground">
              {students.length}
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <p className="text-sm text-muted-foreground">Grade 9</p>
            <p className="text-2xl font-bold text-foreground">
              {students.filter((s) => s.grade === "Grade 9").length}
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <p className="text-sm text-muted-foreground">Grade 10</p>
            <p className="text-2xl font-bold text-foreground">
              {students.filter((s) => s.grade === "Grade 10").length}
            </p>
          </div>
          <div className="rounded-lg border bg-card p-4">
            <p className="text-sm text-muted-foreground">Grade 11-12</p>
            <p className="text-2xl font-bold text-foreground">
              {
                students.filter(
                  (s) => s.grade === "Grade 11" || s.grade === "Grade 12"
                ).length
              }
            </p>
          </div>
        </div>

        {/* Table */}
        <StudentTable
          students={filteredStudents}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
        />

        {/* Dialogs */}
        <StudentDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          student={selectedStudent}
          onSave={handleSave}
        />
        <DeleteConfirmDialog
          open={deleteDialogOpen}
          onOpenChange={setDeleteDialogOpen}
          onConfirm={handleDeleteConfirm}
          studentName={selectedStudent?.name || ""}
        />
      </div>
    </div>
  );
};

export default Index;
