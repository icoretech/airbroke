"use client";

import { useState } from "react";
import ClientMutationError from "@/components/common/ClientMutationError";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useClientMutation } from "@/hooks/useClientMutation";
import {
  deleteProject,
  deleteProjectNotices,
} from "@/lib/actions/projectActions";

export default function DangerActions({
  projectId,
  projectName,
}: {
  projectId: string;
  projectName: string;
}) {
  const { clearError, errorMessage, isBusy, runMutation } = useClientMutation();
  const [openDialog, setOpenDialog] = useState<"errors" | "project" | null>(
    null,
  );

  function handleOpenChange(dialog: "errors" | "project", open: boolean) {
    // Stay open while working, so that a failure is reported in the dialog.
    if (isBusy) return;
    clearError();
    setOpenDialog(open ? dialog : null);
  }

  function handleDeleteAllErrors() {
    runMutation({
      action: () => deleteProjectNotices(projectId),
      errorMessage: "Could not delete project errors",
      onSuccess: () => setOpenDialog(null),
    });
  }

  function handleDeleteProject() {
    runMutation({
      action: () => deleteProject(projectId),
      errorMessage: "Could not delete project",
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="text-xs text-muted-foreground">
        Irreversible operations. Proceed with caution.
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <AlertDialog
          open={openDialog === "errors"}
          onOpenChange={(open) => handleOpenChange("errors", open)}
        >
          <AlertDialogTrigger
            render={
              <Button
                variant="destructive"
                size="sm"
                className="bg-destructive-surface text-destructive-foreground hover:bg-destructive-surface/90"
                disabled={isBusy}
              />
            }
          >
            Delete All Errors
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete all errors?</AlertDialogTitle>
              <AlertDialogDescription>
                This will remove all exceptions for "{projectName}". This action
                cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <ClientMutationError message={errorMessage} />
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isBusy}>Cancel</AlertDialogCancel>
              <AlertDialogAction
                className="bg-destructive-surface text-destructive-foreground hover:bg-destructive-surface/90"
                onClick={() => {
                  handleDeleteAllErrors();
                }}
                disabled={isBusy}
              >
                Delete All Errors
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <AlertDialog
          open={openDialog === "project"}
          onOpenChange={(open) => handleOpenChange("project", open)}
        >
          <AlertDialogTrigger
            render={
              <Button
                variant="destructive"
                size="sm"
                className="bg-destructive-surface text-destructive-foreground hover:bg-destructive-surface/90"
                disabled={isBusy}
              />
            }
          >
            Delete Project
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete project?</AlertDialogTitle>
              <AlertDialogDescription>
                Project "{projectName}" will be permanently deleted. This action
                cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <ClientMutationError message={errorMessage} />
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isBusy}>Cancel</AlertDialogCancel>
              <AlertDialogAction
                className="bg-destructive-surface text-destructive-foreground hover:bg-destructive-surface/90"
                onClick={() => {
                  handleDeleteProject();
                }}
                disabled={isBusy}
              >
                Delete Project
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
