import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Input,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui";

function getInitialDark() {
  if (typeof window === "undefined") return false;

  const stored = localStorage.getItem("theme");
  if (stored) return stored === "dark";

  // default = LIGHT (fallback to system if you want)
  return false;
  // or:
  // return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function App() {
  const [isDark, setIsDark] = useState(getInitialDark);
  const [name, setName] = useState("Alex Morgan");
  const [email, setEmail] = useState("alex@example.com");
  const [saved, setSaved] = useState(false);
  const [deleteText, setDeleteText] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);

  useEffect(() => {
    const root = document.documentElement;

    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const canDelete = useMemo(() => deleteText.trim() === "DELETE", [deleteText]);

  function onSave(e) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function onConfirmDelete() {
    setDeleted(true);
    setDeleteOpen(false);
    setDeleteText("");
  }

  return (
    <div className="min-h-screen">
      <div className="mx-auto w-full max-w-4xl px-4 py-10">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight">
              Workspace Settings
            </h1>
            <p className="text-sm text-muted-foreground">
              Update your profile and manage workspace actions.
            </p>
          </div>

          <Button
            variant="outline"
            onClick={() => setIsDark((v) => !v)}
            aria-pressed={isDark}
          >
            {isDark ? "Light mode" : "Dark mode"}
          </Button>
        </header>

        <main className="mt-8 grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Profile</CardTitle>
              <CardDescription>
                Change how your profile appears to teammates.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={onSave} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Display name</label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <Button type="submit">Save</Button>
                  {saved && (
                    <span className="text-sm text-muted-foreground">
                      Saved
                    </span>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          <Card className="border-destructive/30">
            <CardHeader>
              <CardTitle>Danger Zone</CardTitle>
              <CardDescription>
                Destructive actions are permanent.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
                <DialogTrigger asChild>
                  <Button variant="destructive">Delete workspace</Button>
                </DialogTrigger>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Delete workspace?</DialogTitle>
                    <DialogDescription>
                      Type <b>DELETE</b> to confirm.
                    </DialogDescription>
                  </DialogHeader>

                  <Input
                    value={deleteText}
                    onChange={(e) => setDeleteText(e.target.value)}
                    placeholder="DELETE"
                  />

                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button
                      variant="destructive"
                      disabled={!canDelete}
                      onClick={onConfirmDelete}
                    >
                      Delete
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              {deleted && (
                <div className="text-sm text-green-600">
                  Workspace deleted.
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}