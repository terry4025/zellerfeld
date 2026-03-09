'use client'

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { Plus, RefreshCw, X } from "lucide-react";

import { adminFetchJson, AdminAuthError } from "@/components/admin/admin-api";
import { useAdminAuth } from "@/components/admin/admin-auth-context";
import {
  type AdminFieldConfig,
  adminResourceConfigs,
  type AdminLookupMap,
} from "@/components/admin/admin-resource-config";
import { adminResourceMeta, type AdminResource } from "@/lib/shared/catalog";

function formatValidationError(error: unknown) {
  if (error && typeof error === "object" && "issues" in error) {
    const issues = (error as { issues: Array<{ path: Array<string | number>; message: string }> }).issues;
    return issues
      .map((issue) => `${issue.path.join(".") || "form"}: ${issue.message}`)
      .join(" ");
  }

  return error instanceof Error ? error.message : "Validation failed.";
}

function getLookupLabel(resource: keyof AdminLookupMap, entry: any) {
  if (resource === "categories" || resource === "creators") {
    return entry.name;
  }

  return entry.name ? `${entry.name} (${entry.slug})` : entry.slug;
}

function coerceFieldValue(field: AdminFieldConfig, value: any) {
  switch (field.type) {
    case "number":
      return value === "" || value === null || value === undefined ? undefined : Number(value);
    case "textarea":
    case "text":
      return typeof value === "string" && value.trim() === "" ? null : value;
    case "checkbox":
      return Boolean(value);
    case "comma-list":
      return String(value ?? "")
        .split(/[\n,]/)
        .map((entry) => entry.trim())
        .filter(Boolean);
    case "collection-items":
      return (Array.isArray(value) ? value : [])
        .filter((item) => item.productSlug)
        .map((item, index) => ({
          productSlug: item.productSlug,
          sortOrder: index + 1,
        }));
    default:
      return value;
  }
}

function buildPayload(fields: AdminFieldConfig[], values: Record<string, any>) {
  return Object.fromEntries(
    fields.map((field) => [
      field.name,
      field.type === "multiselect"
        ? Array.isArray(values[field.name])
          ? values[field.name]
          : []
        : coerceFieldValue(field, values[field.name]),
    ]),
  );
}

function renderField(
  field: AdminFieldConfig,
  values: Record<string, any>,
  setValues: React.Dispatch<React.SetStateAction<Record<string, any>>>,
  lookups: AdminLookupMap,
) {
  const sharedLabel = (
    <div className="mb-2">
      <label className="text-sm font-semibold text-white/80">{field.label}</label>
      {field.description ? (
        <p className="mt-1 text-xs leading-5 text-white/45">{field.description}</p>
      ) : null}
    </div>
  );

  if (field.type === "checkbox") {
    return (
      <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
        <input
          type="checkbox"
          checked={Boolean(values[field.name])}
          onChange={(event) =>
            setValues((current) => ({ ...current, [field.name]: event.target.checked }))
          }
          className="h-4 w-4 rounded border-white/20 bg-black text-white"
        />
        <span className="text-sm font-medium text-white/75">{field.label}</span>
      </label>
    );
  }

  if (field.type === "select") {
    const options =
      field.options ??
      (field.optionsSource
        ? (lookups[field.optionsSource] ?? []).map((entry: any) => ({
            label: getLookupLabel(field.optionsSource!, entry),
            value: entry.slug,
          }))
        : []);

    return (
      <div>
        {sharedLabel}
        <select
          value={values[field.name] ?? ""}
          onChange={(event) =>
            setValues((current) => ({ ...current, [field.name]: event.target.value }))
          }
          className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none"
        >
          <option value="">Select an option</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  if (field.type === "multiselect") {
    const options = (lookups[field.optionsSource] ?? []).map((entry: any) => ({
      label: getLookupLabel(field.optionsSource, entry),
      value: entry.slug,
    }));
    const selected = new Set(Array.isArray(values[field.name]) ? values[field.name] : []);

    return (
      <div>
        {sharedLabel}
        <div className="grid gap-2 rounded-3xl border border-white/10 bg-black/30 p-4 md:grid-cols-2">
          {options.map((option) => (
            <label key={option.value} className="flex items-center gap-3 rounded-2xl bg-white/5 px-3 py-2 text-sm text-white/75">
              <input
                type="checkbox"
                checked={selected.has(option.value)}
                onChange={(event) =>
                  setValues((current) => {
                    const currentValues = new Set(
                      Array.isArray(current[field.name]) ? current[field.name] : [],
                    );

                    if (event.target.checked) {
                      currentValues.add(option.value);
                    } else {
                      currentValues.delete(option.value);
                    }

                    return {
                      ...current,
                      [field.name]: Array.from(currentValues),
                    };
                  })
                }
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </div>
    );
  }

  if (field.type === "comma-list") {
    return (
      <div>
        {sharedLabel}
        <textarea
          value={Array.isArray(values[field.name]) ? values[field.name].join(", ") : values[field.name] ?? ""}
          onChange={(event) =>
            setValues((current) => ({ ...current, [field.name]: event.target.value }))
          }
          placeholder={field.placeholder}
          className="min-h-28 w-full rounded-3xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none placeholder:text-white/30"
        />
      </div>
    );
  }

  if (field.type === "collection-items") {
    const items = Array.isArray(values[field.name])
      ? (values[field.name] as Array<{ productSlug: string; sortOrder: number }>)
      : [];
    const options = (lookups.products ?? []).map((product: any) => ({
      label: `${product.name} (${product.slug})`,
      value: product.slug,
    }));

    return (
      <div>
        {sharedLabel}
        <div className="space-y-3 rounded-3xl border border-white/10 bg-black/30 p-4">
          {items.map((item, index) => (
            <div key={`${item.productSlug}-${index}`} className="grid gap-3 rounded-2xl bg-white/5 p-3 md:grid-cols-[1fr_auto]">
              <select
                value={item.productSlug}
                onChange={(event) =>
                  setValues((current) => {
                    const nextItems = [...(current[field.name] ?? [])];
                    nextItems[index] = { ...nextItems[index], productSlug: event.target.value };
                    return { ...current, [field.name]: nextItems };
                  })
                }
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none"
              >
                <option value="">Select a product</option>
                {options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setValues((current) => {
                      const nextItems = [...(current[field.name] ?? [])];
                      if (index > 0) {
                        [nextItems[index - 1], nextItems[index]] = [nextItems[index], nextItems[index - 1]];
                      }
                      return { ...current, [field.name]: nextItems };
                    })
                  }
                  className="rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-white/75"
                >
                  Up
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setValues((current) => {
                      const nextItems = [...(current[field.name] ?? [])];
                      if (index < nextItems.length - 1) {
                        [nextItems[index + 1], nextItems[index]] = [nextItems[index], nextItems[index + 1]];
                      }
                      return { ...current, [field.name]: nextItems };
                    })
                  }
                  className="rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-white/75"
                >
                  Down
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setValues((current) => ({
                      ...current,
                      [field.name]: (current[field.name] ?? []).filter((_: unknown, itemIndex: number) => itemIndex !== index),
                    }))
                  }
                  className="rounded-full border border-red-400/30 px-3 py-2 text-xs font-semibold text-red-200"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setValues((current) => ({
                ...current,
                [field.name]: [...(current[field.name] ?? []), { productSlug: "", sortOrder: items.length + 1 }],
              }))
            }
            className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white/75"
          >
            Add item
          </button>
        </div>
      </div>
    );
  }

  if (field.type === "textarea") {
    return (
      <div>
        {sharedLabel}
        <textarea
          value={values[field.name] ?? ""}
          onChange={(event) =>
            setValues((current) => ({ ...current, [field.name]: event.target.value }))
          }
          placeholder={field.placeholder}
          className="min-h-28 w-full rounded-3xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none placeholder:text-white/30"
        />
      </div>
    );
  }

  return (
    <div>
      {sharedLabel}
      <input
        type={field.type === "number" ? "number" : "text"}
        value={values[field.name] ?? ""}
        onChange={(event) =>
          setValues((current) => ({ ...current, [field.name]: event.target.value }))
        }
        placeholder={field.placeholder}
        className="w-full rounded-3xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none placeholder:text-white/30"
      />
    </div>
  );
}

export function AdminResourcePage({
  resource,
}: {
  resource: AdminResource;
}) {
  const { secret, clearSecret } = useAdminAuth();
  const config = useMemo(() => adminResourceConfigs[resource], [resource]);
  const [records, setRecords] = useState<any[]>([]);
  const [lookups, setLookups] = useState<AdminLookupMap>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any | null>(null);
  const [values, setValues] = useState<Record<string, any>>(config.defaults);

  const loadRecords = useCallback(async () => {
    if (!secret) {
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const [resourceResponse, ...lookupResponses] = await Promise.all([
        adminFetchJson<any[]>(`/api/admin/${resource}`, secret),
        ...(config.lookups ?? []).map((lookup) =>
          adminFetchJson<any[]>(`/api/admin/${lookup}`, secret).then((payload) => ({
            lookup,
            data: payload.data,
          })),
        ),
      ]);

      setRecords(resourceResponse.data);
      setLookups(Object.fromEntries(lookupResponses.map((response) => [response.lookup, response.data])));
    } catch (error) {
      if (error instanceof AdminAuthError) {
        clearSecret();
        return;
      }

      setError(error instanceof Error ? error.message : "Unable to load resource.");
    } finally {
      setIsLoading(false);
    }
  }, [clearSecret, config.lookups, resource, secret])

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  function openCreate() {
    setEditingRecord(null);
    setValues(config.defaults);
    setFormError(null);
    setIsEditorOpen(true);
  }

  function openEdit(record: any) {
    setEditingRecord(record);
    setValues(config.normalize ? config.normalize(record) : { ...config.defaults, ...record });
    setFormError(null);
    setIsEditorOpen(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!secret) {
      return;
    }

    try {
      setIsSaving(true);
      setFormError(null);

      const payload = buildPayload(config.fields, values);
      const schema = editingRecord ? config.updateSchema : config.createSchema;
      const parsed = schema.parse(payload);

      await adminFetchJson<any>(
        editingRecord ? `/api/admin/${resource}/${editingRecord.id}` : `/api/admin/${resource}`,
        secret,
        {
          method: editingRecord ? "PUT" : "POST",
          body: JSON.stringify(parsed),
        },
      );

      setIsEditorOpen(false);
      setEditingRecord(null);
      setValues(config.defaults);
      await loadRecords();
    } catch (error) {
      if (error instanceof AdminAuthError) {
        clearSecret();
        return;
      }

      setFormError(formatValidationError(error));
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(record: any) {
    if (!secret || !window.confirm(`Delete this ${adminResourceMeta[resource].singular.toLowerCase()}?`)) {
      return;
    }

    try {
      await adminFetchJson<any>(`/api/admin/${resource}/${record.id}`, secret, {
        method: "DELETE",
      });
      await loadRecords();
    } catch (error) {
      if (error instanceof AdminAuthError) {
        clearSecret();
        return;
      }

      setError(error instanceof Error ? error.message : "Delete failed.");
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">
            {adminResourceMeta[resource].singular}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em]">
            {config.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-white/65">{config.description}</p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => loadRecords()}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-3 text-sm font-semibold text-white/75 transition-colors hover:bg-white hover:text-black"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-black transition-colors hover:bg-white/85"
          >
            <Plus size={16} />
            New {adminResourceMeta[resource].singular}
          </button>
        </div>
      </div>

      {error ? (
        <div className="rounded-[28px] border border-red-500/30 bg-red-500/10 p-5 text-sm font-medium text-red-200">
          {error}
        </div>
      ) : null}

      <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-white/10">
            <thead className="bg-white/[0.03]">
              <tr>
                {config.columns.map((column) => (
                  <th
                    key={column.key}
                    className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-[0.22em] text-white/45"
                  >
                    {column.label}
                  </th>
                ))}
                <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-[0.22em] text-white/45">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {isLoading ? (
                <tr>
                  <td colSpan={config.columns.length + 1} className="px-4 py-10 text-center text-sm text-white/45">
                    Loading {config.title.toLowerCase()}...
                  </td>
                </tr>
              ) : records.length ? (
                records.map((record) => (
                  <tr key={record.id} className="align-top">
                    {config.columns.map((column) => (
                      <td key={`${record.id}-${column.key}`} className="px-4 py-4 text-sm text-white/78">
                        {column.render(record)}
                      </td>
                    ))}
                    <td className="px-4 py-4">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(record)}
                          className="rounded-full border border-white/10 px-3 py-2 text-xs font-semibold text-white/75"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(record)}
                          className="rounded-full border border-red-400/30 px-3 py-2 text-xs font-semibold text-red-200"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={config.columns.length + 1} className="px-4 py-10 text-center text-sm text-white/45">
                    No {config.title.toLowerCase()} yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isEditorOpen ? (
        <div className="fixed inset-0 z-[120] flex justify-end bg-black/70 backdrop-blur-sm">
          <div className="h-full w-full max-w-2xl overflow-y-auto border-l border-white/10 bg-[#080808] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.55)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-white/45">
                  {editingRecord ? "Edit" : "Create"}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">
                  {editingRecord
                    ? `Edit ${adminResourceMeta[resource].singular}`
                    : `New ${adminResourceMeta[resource].singular}`}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsEditorOpen(false)}
                className="rounded-full border border-white/10 p-2 text-white/75"
              >
                <X size={18} />
              </button>
            </div>

            <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
              {config.fields.map((field) => (
                <div key={field.name}>{renderField(field, values, setValues, lookups)}</div>
              ))}
              {formError ? (
                <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm font-medium text-red-200">
                  {formError}
                </div>
              ) : null}
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-white/85 disabled:opacity-60"
                >
                  {isSaving ? "Saving..." : editingRecord ? "Save changes" : "Create record"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditorOpen(false)}
                  className="inline-flex items-center rounded-full border border-white/10 px-5 py-3 text-sm font-semibold text-white/75"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
