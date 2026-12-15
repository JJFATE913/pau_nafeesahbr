"use client";

import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import ImageListItemBar from "@mui/material/ImageListItemBar";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { useEffect, useState } from "react";

type GalleryItem = {
  id: string;
  url: string;
  caption: string;
  createdAt: string;
};

export default function AdminGalleryManager() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [editCaption, setEditCaption] = useState("");
  const [savingTitle, setSavingTitle] = useState(false);
  const theme = useTheme();
  const compact = useMediaQuery(theme.breakpoints.down("sm"));
  const medium = useMediaQuery(theme.breakpoints.down("md"));

  async function loadGallery() {
    const response = await fetch("/api/gallery", { cache: "no-store" });
    const data = await response.json();
    setItems(data.items ?? []);
  }

  useEffect(() => {
    const id = window.setTimeout(() => {
      loadGallery().catch(() => setError("Unable to load gallery"));
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  async function handleUpload(event: React.FormEvent) {
    event.preventDefault();
    if (!file) {
      setError("Choose a photo first.");
      return;
    }
    setBusy(true);
    setError(null);
    setMessage(null);
    const body = new FormData();
    body.append("image", file);
    body.append("caption", caption);
    try {
      const response = await fetch("/api/gallery", {
        method: "POST",
        body,
        credentials: "include",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Upload failed");
      setCaption("");
      setFile(null);
      setMessage("Photo added to Past Customers.");
      await loadGallery();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  function startEdit(item: GalleryItem) {
    setError(null);
    setMessage(null);
    setEditing(item);
    setEditCaption(item.caption);
  }

  function closeEdit() {
    if (savingTitle) return;
    setEditing(null);
    setEditCaption("");
  }

  async function saveTitle() {
    if (!editing) return;
    setSavingTitle(true);
    setError(null);
    setMessage(null);
    try {
      const response = await fetch("/api/gallery", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ id: editing.id, caption: editCaption }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to update title");
      const nextCaption =
        typeof data.item?.caption === "string" ? data.item.caption : editCaption.trim().slice(0, 120);
      setItems((current) =>
        current.map((item) => (item.id === editing.id ? { ...item, caption: nextCaption } : item)),
      );
      setMessage("Title updated.");
      setEditing(null);
      setEditCaption("");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to update title");
    } finally {
      setSavingTitle(false);
    }
  }

  async function handleDelete(id: string) {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch(`/api/gallery?id=${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Delete failed");
      await loadGallery();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Stack spacing={3}>
      {error ? <Alert severity="error">{error}</Alert> : null}
      {message ? <Alert severity="success">{message}</Alert> : null}
      <Box
        component="form"
        onSubmit={handleUpload}
        sx={{
          p: 3,
          borderRadius: 3,
          border: "1px dashed rgba(244, 167, 197, 0.4)",
          backgroundColor: "background.paper",
        }}
      >
        <Typography variant="h5" sx={{ mb: 2 }}>
          Add a new look
        </Typography>
        <Stack spacing={2} sx={{ maxWidth: 480 }}>
          <Button variant="outlined" component="label">
            {file ? file.name : "Choose photo"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              hidden
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
          </Button>
          <TextField
            label="Title (optional)"
            value={caption}
            onChange={(event) => setCaption(event.target.value)}
          />
          <Button type="submit" variant="contained" disabled={busy} sx={{ alignSelf: "flex-start" }}>
            {busy ? "Saving…" : "Publish to Past Customers"}
          </Button>
        </Stack>
      </Box>
      <ImageList cols={compact ? 1 : medium ? 2 : 3} gap={16} sx={{ overflow: "visible" }}>
        {items.map((item) => (
          <ImageListItem key={item.id} sx={{ borderRadius: 2, overflow: "hidden" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.url} alt={item.caption || "Past customer look"} style={{ height: 220, objectFit: "cover" }} />
            <ImageListItemBar
              title={item.caption || "Untitled look"}
              actionIcon={
                <Box sx={{ display: "flex", pr: 0.5 }}>
                  <IconButton
                    aria-label={`Edit title for ${item.caption || "photo"}`}
                    onClick={() => startEdit(item)}
                    sx={{ color: "white" }}
                  >
                    <EditOutlinedIcon />
                  </IconButton>
                  <IconButton
                    aria-label={`Delete ${item.caption || "photo"}`}
                    onClick={() => handleDelete(item.id)}
                    disabled={busy}
                    sx={{ color: "white" }}
                  >
                    <DeleteOutlineIcon />
                  </IconButton>
                </Box>
              }
            />
          </ImageListItem>
        ))}
      </ImageList>
      <Dialog
        open={Boolean(editing)}
        onClose={closeEdit}
        fullWidth
        maxWidth="xs"
        slotProps={{
          paper: {
            component: "form",
            onSubmit: (event: React.FormEvent<HTMLFormElement>) => {
              event.preventDefault();
              void saveTitle();
            },
          },
        }}
      >
        <DialogTitle>Edit title</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Title"
            value={editCaption}
            onChange={(event) => setEditCaption(event.target.value)}
            fullWidth
            slotProps={{ htmlInput: { maxLength: 120 } }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={closeEdit} color="inherit" disabled={savingTitle}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={savingTitle}>
            {savingTitle ? "Saving…" : "Save title"}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}
