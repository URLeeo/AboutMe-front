"use client";

import { Plus, Trash2, Pencil } from "lucide-react";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { Spinner } from "@/components/ui/Spinner";
import { PageHeader } from "@/components/ui/PageHeader";
import type { CrudApi } from "@/lib/api/crud";

interface CrudManagerProps<T extends { id: string }, TCreate, TUpdate> {
  title: string;
  description: string;
  createLabel: string;
  api: CrudApi<T, TCreate, TUpdate>;
  columns: Array<{ header: string; cell: (item: T) => ReactNode }>;
  renderForm: (props: { item?: T; onSubmit: (values: TCreate | TUpdate) => Promise<void> }) => ReactNode;
  renderCard?: (item: T) => ReactNode;
  searchPlaceholder?: string;
  disabledReason?: string;
}

export function CrudManager<T extends { id: string }, TCreate, TUpdate>({ title, description, createLabel, api, columns, renderForm, renderCard, searchPlaceholder = "Search by name", disabledReason }: CrudManagerProps<T, TCreate, TUpdate>) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState<T | undefined>();
  const [open, setOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const canUse = !disabledReason;

  const load = useCallback(async (search = query) => {
    if (!canUse) return;
    setLoading(true);
    try {
      const response = search.trim() ? await api.search(search.trim()) : await api.list();
      setItems(response.data?.items ?? []);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not load data");
    } finally {
      setLoading(false);
    }
  }, [api, canUse, query]);

  useEffect(() => {
    void load("");
  }, [canUse, load]);

  const modalTitle = useMemo(() => editing ? `Edit ${createLabel.toLowerCase()}` : createLabel, [createLabel, editing]);

  async function submit(values: TCreate | TUpdate) {
    try {
      if (editing) await api.update(editing.id, values as TUpdate);
      else await api.create(values as TCreate);
      toast.success(editing ? "Updated successfully" : "Created successfully");
      setOpen(false);
      setEditing(undefined);
      await load();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Save failed");
    }
  }

  async function confirmDelete() {
    if (!deleteId) return;
    try {
      await api.remove(deleteId);
      toast.success("Deleted successfully");
      setDeleteId(null);
      await load();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Delete failed");
    }
  }

  if (disabledReason) return <EmptyState title={title} description={disabledReason} action={<Button icon={<Plus className="h-4 w-4" />}>Create profile first</Button>} />;

  return (
    <section className="space-y-6">
      <PageHeader
        eyebrow="CV content"
        title={title}
        description={description}
        actions={<Button icon={<Plus className="h-4 w-4" />} onClick={() => { setEditing(undefined); setOpen(true); }}>{createLabel}</Button>}
      />
      <div className="flex flex-col gap-3 border-y border-slate-200 py-4 sm:flex-row sm:items-center sm:justify-between">
        <form className="flex w-full max-w-xl gap-3" onSubmit={(event) => { event.preventDefault(); void load(); }}>
          <Input placeholder={searchPlaceholder} value={query} onChange={(event) => setQuery(event.target.value)} />
          <Button type="submit" variant="secondary">Search</Button>
        </form>
        <p className="text-sm text-slate-500">{items.length} records</p>
      </div>
      {loading ? <div className="flex h-48 items-center justify-center"><Spinner /></div> : items.length === 0 ? <EmptyState title="No records yet" description="Create the first item to start filling your CV." action={<Button icon={<Plus className="h-4 w-4" />} onClick={() => setOpen(true)}>{createLabel}</Button>} /> : (
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {items.map((item) => (
            <div key={item.id} className="group py-5 transition duration-200 hover:bg-zinc-50/70">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0 flex-1 px-1">
                  {renderCard ? renderCard(item) : (
                    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                      {columns.map((column) => <div key={column.header}><p className="text-xs font-bold uppercase tracking-wide text-slate-400">{column.header}</p><div className="mt-1 text-sm text-slate-700">{column.cell(item)}</div></div>)}
                    </div>
                  )}
                </div>
                <div className="flex gap-2 px-1 md:opacity-80 md:transition md:group-hover:opacity-100">
                  <Button variant="secondary" className="h-9 w-9 px-0" aria-label="Edit" icon={<Pencil className="h-4 w-4" />} onClick={() => { setEditing(item); setOpen(true); }} />
                  <Button variant="secondary" className="h-9 w-9 px-0 text-rose-600" aria-label="Delete" icon={<Trash2 className="h-4 w-4" />} onClick={() => setDeleteId(item.id)} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <Modal open={open} title={modalTitle} onClose={() => setOpen(false)}>{renderForm({ item: editing, onSubmit: submit })}</Modal>
      <ConfirmDialog open={Boolean(deleteId)} title="Delete item" description="This action cannot be undone." onCancel={() => setDeleteId(null)} onConfirm={confirmDelete} />
    </section>
  );
}
