"use client";

import type {
  Certificate,
  ContactMessage,
  EducationItem,
  ExperienceItem,
  InternshipItem,
  ProjectItem,
  SiteData,
} from "@/lib/types";
import { MediaPreview } from "@/components/MediaPreview";
import { ToolIcon } from "@/components/ToolIcon";
import { withLocalToolIcons } from "@/lib/toolIcons";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Tab = "profil" | "cv" | "pendidikan" | "pengalaman" | "project" | "tools" | "sertifikat" | "pesan";

export function AdminDashboard({
  site,
  certificates,
  messages = [],
}: {
  site: SiteData;
  certificates: Certificate[];
  messages?: ContactMessage[];
}) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("sertifikat");
  const [profile, setProfile] = useState(() => ({ ...site, tools: withLocalToolIcons(site.tools) }));
  const [certs, setCerts] = useState(certificates);
  const [inbox, setInbox] = useState(messages);
  const [status, setStatus] = useState("");
  const [editing, setEditing] = useState<Certificate | null>(null);
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [saving, setSaving] = useState(false);
  const [toolName, setToolName] = useState("");
  const cvInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setProfile({ ...site, tools: withLocalToolIcons(site.tools) });
  }, [site]);

  useEffect(() => {
    setInbox(messages);
  }, [messages]);

  const unreadCount = inbox.filter((m) => !m.read).length;

  async function toggleMessageRead(item: ContactMessage) {
    setInbox((list) => list.map((m) => (m.id === item.id ? { ...m, read: !item.read } : m)));
    const res = await fetch("/api/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, read: !item.read }),
    });
    if (!res.ok) {
      setInbox((list) => list.map((m) => (m.id === item.id ? { ...m, read: item.read } : m)));
      setStatus("Gagal memperbarui status pesan.");
    }
  }

  async function removeMessage(id: string) {
    if (!confirm("Hapus pesan ini?")) return;
    const previous = inbox;
    setInbox((list) => list.filter((m) => m.id !== id));
    const res = await fetch(`/api/messages?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      setStatus("Pesan dihapus.");
    } else {
      setInbox(previous);
      setStatus("Gagal menghapus pesan.");
    }
  }

  const emptyCert = useMemo<Certificate>(
    () => ({
      id: "",
      title: "",
      issuer: "",
      date: new Date().toISOString().slice(0, 10),
      category: site.fields[0]?.slug || "web-programmer",
      image: "",
      description: "",
    }),
    [site.fields]
  );

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/sakura");
    router.refresh();
  }

  async function saveProfile(e?: FormEvent) {
    e?.preventDefault();
    setSaving(true);
    setStatus("Menyimpan...");
    try {
      const form = e?.currentTarget instanceof HTMLFormElement ? e.currentTarget : undefined;
      const fileInput = form?.querySelector('input[type="file"][name="photoFile"]') as HTMLInputElement | null;
      const cvInput = form?.querySelector('input[type="file"][name="cvFile"]') as HTMLInputElement | null;
      const file = fileInput?.files?.[0];
      const cvFile = cvInput?.files?.[0] || cvInputRef.current?.files?.[0];
      let nextProfile = { ...profile, tools: withLocalToolIcons(profile.tools) };
      if (file && file.size > 0) {
        const url = await uploadImage(file);
        nextProfile = { ...nextProfile, photo: url };
      }
      if (cvFile && cvFile.size > 0) {
        const url = await uploadImage(cvFile);
        nextProfile = { ...nextProfile, cv: url };
      }
      setProfile(nextProfile);

      const res = await fetch("/api/site", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextProfile),
      });
      const json = await res.json().catch(() => ({}));
      if (res.status === 401) {
        setStatus("Sesi habis. Masuk lagi di halaman login.");
        return;
      }
      if (!res.ok) {
        setStatus(json.error || "Gagal menyimpan profil.");
        return;
      }
      if (json.site) setProfile(json.site);
      setStatus("Profil tersimpan. Silakan cek beranda.");
      router.refresh();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Gagal menyimpan. Coba lagi.");
    } finally {
      setSaving(false);
    }
  }

  async function uploadImage(file: File) {
    const data = new FormData();
    data.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", credentials: "include", body: data });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || "upload gagal");
    return json.url as string;
  }

  async function persistSite(nextProfile: SiteData, okMessage: string) {
    const res = await fetch("/api/site", {
      method: "PUT",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nextProfile),
    });
    const json = await res.json().catch(() => ({}));
    if (res.status === 401) {
      setStatus("Sesi habis. Masuk lagi di halaman login.");
      return false;
    }
    if (!res.ok) {
      setStatus(json.error || "Gagal menyimpan.");
      return false;
    }
    if (json.site) setProfile({ ...json.site, tools: withLocalToolIcons(json.site.tools || []) });
    else setProfile(nextProfile);
    setStatus(okMessage);
    router.refresh();
    return true;
  }

  async function saveCv() {
    const file = cvInputRef.current?.files?.[0];
    if (!file || file.size === 0) {
      setStatus("Pilih file PDF CV dulu.");
      return;
    }
    setSaving(true);
    setStatus("Mengunggah CV...");
    try {
      const url = await uploadImage(file);
      const nextProfile = { ...profile, tools: withLocalToolIcons(profile.tools), cv: url };
      await persistSite(nextProfile, "CV tersimpan. Cek tombol Lihat CV di beranda.");
      if (cvInputRef.current) cvInputRef.current.value = "";
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Gagal mengunggah CV.");
    } finally {
      setSaving(false);
    }
  }

  async function clearCv() {
    if (!confirm("Hapus CV dari website?")) return;
    setSaving(true);
    try {
      const nextProfile = { ...profile, tools: withLocalToolIcons(profile.tools), cv: "" };
      await persistSite(nextProfile, "CV dihapus.");
    } finally {
      setSaving(false);
    }
  }

  async function saveCert(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    let image = String(fd.get("image") || editing?.image || "");
    const file = fd.get("file") as File | null;
    try {
      if (file && file.size > 0) image = await uploadImage(file);
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Gagal mengunggah file");
      return;
    }
    const payload: Certificate = {
      id: editing?.id || "",
      title: String(fd.get("title")),
      issuer: String(fd.get("issuer")),
      date: String(fd.get("date")),
      category: String(fd.get("category")),
      description: String(fd.get("description")),
      image,
    };
    const res = await fetch(editing?.id ? `/api/certificates/${editing.id}` : "/api/certificates", {
      method: editing?.id ? "PUT" : "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      setStatus("Gagal menyimpan sertifikat");
      return;
    }
    const saved = await res.json();
    setCerts((prev) => {
      const rest = prev.filter((c) => c.id !== saved.id);
      return [saved, ...rest].sort((a, b) => (a.date < b.date ? 1 : -1));
    });
    setEditing(null);
    form.reset();
    setStatus(editing?.id ? "Sertifikat diubah." : "Sertifikat baru ditambahkan.");
    router.refresh();
  }

  async function removeCert(id: string) {
    if (!confirm("Hapus sertifikat ini?")) return;
    await fetch(`/api/certificates/${id}`, { method: "DELETE" });
    setCerts((prev) => prev.filter((c) => c.id !== id));
    setStatus("Sertifikat dihapus");
    router.refresh();
  }

  async function addTool(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("toolName") || toolName).trim();
    if (!name) {
      setStatus("Isi nama tool dulu.");
      return;
    }
    const file = fd.get("toolIcon") as File | null;
    let icon = "";
    try {
      if (file && file.size > 0) icon = await uploadImage(file);
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Gagal unggah ikon");
      return;
    }
    const id = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") || crypto.randomUUID();
    const tool = withLocalToolIcons([{ id, name, icon }])[0];
    setProfile((p) => ({ ...p, tools: [...p.tools, tool] }));
    setToolName("");
    e.currentTarget.reset();
    setStatus("Tool ditambahkan. Klik Simpan tools supaya tampil di beranda.");
  }

  function removeTool(id: string) {
    setProfile((p) => ({ ...p, tools: p.tools.filter((t) => t.id !== id) }));
  }

  async function saveList(next: Partial<SiteData>, okMessage: string) {
    setSaving(true);
    const ok = await persistSite({ ...profile, tools: withLocalToolIcons(profile.tools), ...next }, okMessage);
    setSaving(false);
    return ok;
  }

  async function addEducation(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const item: EducationItem = {
      id: crypto.randomUUID(),
      period: String(fd.get("period") || ""),
      school: String(fd.get("school") || ""),
      major: String(fd.get("major") || ""),
      note: String(fd.get("note") || ""),
    };
    if (!item.school) {
      setStatus("Isi nama sekolah dulu.");
      return;
    }
    const ok = await saveList({ education: [...(profile.education || []), item] }, "Pendidikan ditambahkan.");
    if (ok) form.reset();
  }

  async function removeEducation(id: string) {
    await saveList({ education: (profile.education || []).filter((x) => x.id !== id) }, "Pendidikan dihapus.");
  }

  async function addExperience(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const item: ExperienceItem = {
      id: crypto.randomUUID(),
      org: String(fd.get("org") || ""),
      role: String(fd.get("role") || ""),
      period: String(fd.get("period") || ""),
      description: String(fd.get("description") || ""),
    };
    if (!item.org || !item.role) {
      setStatus("Isi nama organisasi dan jabatan dulu.");
      return;
    }
    const ok = await saveList(
      { experience: [...(profile.experience || []), item] },
      "Pengalaman organisasi tersimpan dan tampil di halaman Tentang."
    );
    if (ok) form.reset();
  }

  async function removeExperience(id: string) {
    await saveList(
      { experience: (profile.experience || []).filter((x) => x.id !== id) },
      "Pengalaman organisasi dihapus."
    );
  }

  async function addInternship(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const item: InternshipItem = {
      id: crypto.randomUUID(),
      org: String(fd.get("org") || ""),
      role: String(fd.get("role") || ""),
      period: String(fd.get("period") || ""),
      description: String(fd.get("description") || ""),
    };
    if (!item.org || !item.role) {
      setStatus("Isi nama perusahaan dan posisi magang dulu.");
      return;
    }
    const ok = await saveList(
      { internships: [...(profile.internships || []), item] },
      "Pengalaman magang tersimpan dan tampil di halaman Tentang."
    );
    if (ok) form.reset();
  }

  async function removeInternship(id: string) {
    await saveList(
      { internships: (profile.internships || []).filter((x) => x.id !== id) },
      "Pengalaman magang dihapus."
    );
  }

  async function saveProject(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    let image = String(fd.get("image") || editingProject?.image || "");
    const file = fd.get("file") as File | null;
    const clearImage = fd.get("clearImage") === "on";
    try {
      if (file && file.size > 0) image = await uploadImage(file);
      else if (clearImage) image = "";
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Gagal mengunggah gambar");
      return;
    }
    const item: ProjectItem = {
      id: editingProject?.id || crypto.randomUUID(),
      title: String(fd.get("title") || "").trim(),
      description: String(fd.get("description") || "").trim(),
      image,
    };
    if (!item.title) {
      setStatus("Isi judul project dulu.");
      return;
    }
    setSaving(true);
    const nextProjects = editingProject
      ? (profile.projects || []).map((p) => (p.id === item.id ? item : p))
      : [item, ...(profile.projects || [])];
    const ok = await persistSite(
      { ...profile, projects: nextProjects },
      editingProject ? "Project diubah." : "Project baru ditambahkan."
    );
    setSaving(false);
    if (!ok) return;
    setEditingProject(null);
    form.reset();
  }

  async function removeProject(id: string) {
    if (!confirm("Hapus project ini?")) return;
    setSaving(true);
    await persistSite(
      { ...profile, projects: (profile.projects || []).filter((p) => p.id !== id) },
      "Project dihapus."
    );
    if (editingProject?.id === id) setEditingProject(null);
    setSaving(false);
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: "pesan", label: unreadCount ? `Pesan (${unreadCount})` : "Pesan" },
    { id: "sertifikat", label: "Sertifikat" },
    { id: "profil", label: "Profil" },
    { id: "cv", label: "CV" },
    { id: "project", label: "Project" },
    { id: "pendidikan", label: "Pendidikan" },
    { id: "pengalaman", label: "Pengalaman" },
    { id: "tools", label: "Tools" },
  ];

  return (
    <div className="page-pad">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="sticker">Dashboard rahasia</p>
          <h1 className="mt-2 font-display text-3xl font-semibold">Halo, {profile.name}</h1>
        </div>
        <button onClick={logout} className="rounded-full bg-white px-4 py-2 font-bold text-blush-700">
          Keluar
        </button>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full px-4 py-2 text-sm font-bold ${
              tab === t.id ? "bg-blush-500 text-white" : "bg-white text-blush-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      {status && (
        <p className="mt-4 rounded-2xl bg-[var(--theme-paper)] px-4 py-2 font-semibold text-[var(--theme-ink)]">
          {status}
        </p>
      )}

      {tab === "pesan" && (
        <div className="mt-6 space-y-4">
          {inbox.length === 0 && (
            <div className="kawaii-card rounded-blob p-6 text-center text-[var(--theme-muted)]">
              Belum ada pesan masuk.
            </div>
          )}
          {inbox.map((m) => (
            <div key={m.id} className="kawaii-card rounded-[28px] p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold">
                    {m.name}
                    {!m.read && (
                      <span className="ml-2 rounded-full bg-blush-500 px-2 py-0.5 text-xs font-bold text-white">
                        baru
                      </span>
                    )}
                  </p>
                  <a href={`mailto:${m.email}`} className="text-sm font-semibold text-[var(--theme-accent)] underline">
                    {m.email}
                  </a>
                  <p className="mt-1 text-xs text-[var(--theme-muted)]">
                    {new Date(m.createdAt).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => toggleMessageRead(m)}
                    className="rounded-full bg-white px-3 py-1.5 text-sm font-bold text-blush-700"
                  >
                    {m.read ? "Tandai belum dibaca" : "Tandai sudah dibaca"}
                  </button>
                  <button
                    onClick={() => removeMessage(m.id)}
                    className="rounded-full bg-white px-3 py-1.5 text-sm font-bold text-rose-600"
                  >
                    Hapus
                  </button>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-wrap rounded-2xl bg-[var(--theme-paper)] p-4 text-sm leading-relaxed">
                {m.message}
              </p>
              {!m.emailed && (
                <p className="mt-2 text-xs font-semibold text-rose-600">
                  Belum terkirim ke email{m.emailError ? `: ${m.emailError}` : "."}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "sertifikat" && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <form key={editing?.id || "new"} onSubmit={saveCert} className="kawaii-card space-y-3 rounded-blob p-5">
            <h2 className="font-display text-xl font-semibold">
              {editing ? "Ubah sertifikat" : "Tambah sertifikat baru"}
            </h2>
            <input name="title" required defaultValue={editing?.title || ""} placeholder="Judul sertifikat" />
            <input name="issuer" required defaultValue={editing?.issuer || ""} placeholder="Penerbit / lembaga" />
            <input name="date" type="date" required defaultValue={editing?.date || emptyCert.date} />
            <input
              name="category"
              defaultValue={editing?.category || ""}
              placeholder="Kategori (ketik sendiri, contoh Kepanitiaan)"
            />
            <textarea
              name="description"
              rows={3}
              defaultValue={editing?.description || ""}
              placeholder="Deskripsi singkat"
            />
            <input name="image" defaultValue={editing?.image || ""} placeholder="URL gambar / PDF (opsional)" />
            <label className="block text-sm font-bold">
              Atau unggah file gambar / PDF
              <input name="file" type="file" accept="image/*,.pdf,application/pdf" className="mt-1" />
            </label>
            <div className="flex gap-2">
              <button className="kawaii-btn">{editing ? "Simpan perubahan" : "Tambah sertifikat"}</button>
              {editing && (
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-full bg-white px-4 py-2 font-bold"
                >
                  Batal
                </button>
              )}
            </div>
          </form>
          <div className="space-y-3">
            {certs.map((c) => (
              <div key={c.id} className="kawaii-card flex items-center gap-3 rounded-3xl p-3">
                <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-blush-50">
                  {c.image ? (
                    <MediaPreview src={c.image} alt="" className="h-full w-full" />
                  ) : (
                    <span className="text-xs font-bold text-[#ee6e9a]">FILE</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display font-semibold">{c.title}</p>
                  <p className="text-xs text-rose">
                    {c.issuer} · {c.date}
                  </p>
                </div>
                <button onClick={() => setEditing(c)} className="text-sm font-bold text-blush-600">
                  Ubah
                </button>
                <button onClick={() => removeCert(c.id)} className="text-sm font-bold text-rose">
                  Hapus
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "profil" && (
        <form onSubmit={saveProfile} className="kawaii-card mt-6 grid gap-3 rounded-blob p-5 md:grid-cols-2">
          <label className="block text-sm font-bold">
            Nama lengkap
            <input className="mt-1" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} placeholder="Nama lengkap" />
          </label>
          <label className="block text-sm font-bold">
            Panggilan
            <input className="mt-1" value={profile.nickname || ""} onChange={(e) => setProfile({ ...profile, nickname: e.target.value })} placeholder="Panggilan" />
          </label>
          <label className="block text-sm font-bold">
            Lokasi
            <input className="mt-1" value={profile.location} onChange={(e) => setProfile({ ...profile, location: e.target.value })} placeholder="Lokasi" />
          </label>
          <label className="block text-sm font-bold">
            Sapaan di beranda
            <input
              className="mt-1"
              value={profile.greeting}
              onChange={(e) => setProfile({ ...profile, greeting: e.target.value })}
              placeholder="Contoh: Designer & Frontend Developer"
            />
          </label>
          <label className="block text-sm font-bold md:col-span-2">
            Tagline
            <input
              className="mt-1"
              value={profile.tagline}
              onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
              placeholder="Contoh: Web Programmer · Design · Editor Video"
            />
          </label>
          <label className="block text-sm font-bold md:col-span-2">
            Bio singkat (dipakai sebagai deskripsi situs)
            <textarea
              className="mt-1"
              rows={3}
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              placeholder="Bio singkat"
            />
          </label>
          <label className="block text-sm font-bold md:col-span-2">
            Deskripsi halaman Tentang (About)
            <textarea
              className="mt-1"
              rows={5}
              value={profile.about}
              onChange={(e) => setProfile({ ...profile, about: e.target.value })}
              placeholder="Cerita tentang kamu yang tampil di halaman Tentang"
            />
            <span className="mt-1 block text-xs font-semibold text-[#c45c7a]">
              Teks ini muncul di paragraf halaman Tentang, digabung dengan Sapaan dan Tagline di atas.
            </span>
          </label>
          <label className="block text-sm font-bold">
            Email
            <input className="mt-1" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} placeholder="Email" />
            <span className="mt-1 block text-xs font-semibold text-[#c45c7a]">
              Tujuan pesan dari halaman Kontak.
            </span>
          </label>
          <label className="block text-sm font-bold">
            Instagram
            <input className="mt-1" value={profile.instagram} onChange={(e) => setProfile({ ...profile, instagram: e.target.value })} placeholder="Instagram" />
          </label>
          <label className="block text-sm font-bold">
            TikTok
            <input className="mt-1" value={profile.tiktok} onChange={(e) => setProfile({ ...profile, tiktok: e.target.value })} placeholder="TikTok" />
          </label>
          <label className="block text-sm font-bold">
            GitHub
            <input className="mt-1" value={profile.github} onChange={(e) => setProfile({ ...profile, github: e.target.value })} placeholder="GitHub" />
          </label>
          <div className="md:col-span-2">
            <p className="mb-1 text-sm font-bold">Foto profil</p>
            <input
              value={profile.photo}
              onChange={(e) => setProfile({ ...profile, photo: e.target.value })}
              placeholder="URL foto atau unggah di bawah"
            />
            <input
              name="photoFile"
              type="file"
              accept="image/*"
              className="mt-2"
            />
          </div>
          <div className="md:col-span-2">
            <p className="mb-1 text-sm font-bold">File CV (PDF)</p>
            <input
              value={profile.cv || ""}
              onChange={(e) => setProfile({ ...profile, cv: e.target.value })}
              placeholder="URL CV atau unggah PDF di bawah"
            />
            <input name="cvFile" type="file" accept="application/pdf,.pdf" className="mt-2" />
          </div>
          <button type="submit" disabled={saving} className="kawaii-btn md:col-span-2">
            {saving ? "Menyimpan..." : "Simpan profil"}
          </button>
        </form>
      )}

      {tab === "cv" && (
        <div className="kawaii-card mt-6 space-y-4 rounded-blob p-5">
          <h2 className="font-display text-xl font-semibold">Curriculum Vitae</h2>
          {profile.cv ? (
            <div className="rounded-3xl bg-white p-4">
              <p className="text-sm font-bold text-[#c45c7a]">CV sudah tersimpan</p>
              <a href={profile.cv} target="_blank" rel="noreferrer" className="mt-2 inline-block font-bold text-[#ee6a9f]">
                Lihat CV saat ini
              </a>
              <p className="mt-1 break-all text-xs text-[#b56b86]">{profile.cv}</p>
            </div>
          ) : (
            <p className="rounded-3xl bg-white p-4 text-sm font-semibold text-[#c45c7a]">
              Belum ada CV. Unggah file PDF supaya tombol Lihat CV / Unduh CV di beranda aktif.
            </p>
          )}
          <label className="block text-sm font-bold">
            {profile.cv ? "Ganti dengan PDF baru" : "Unggah PDF CV"}
            <input ref={cvInputRef} type="file" accept="application/pdf,.pdf" className="mt-2 block w-full" />
          </label>
          <p className="text-xs text-[#c45c7a]">Format PDF, maksimal 10MB.</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={saveCv} disabled={saving} className="kawaii-btn">
              {saving ? "Menyimpan..." : profile.cv ? "Perbarui CV" : "Unggah CV"}
            </button>
            {profile.cv && (
              <button type="button" onClick={clearCv} disabled={saving} className="rounded-full bg-white px-4 py-2 font-bold text-rose">
                Hapus CV
              </button>
            )}
          </div>
        </div>
      )}

      {tab === "project" && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
          <form key={editingProject?.id || "new-project"} onSubmit={saveProject} className="kawaii-card space-y-3 rounded-blob p-5">
            <h2 className="font-display text-xl font-semibold">
              {editingProject ? "Ubah project" : "Tambah project"}
            </h2>
            <p className="text-sm text-[#c45c7a]">Tampil di halaman Project sebagai buku. Gambar sampul opsional.</p>
            <input name="title" required defaultValue={editingProject?.title || ""} placeholder="Judul project" />
            <textarea
              name="description"
              rows={5}
              defaultValue={editingProject?.description || ""}
              placeholder="Deskripsi"
            />
            <input name="image" defaultValue={editingProject?.image || ""} placeholder="URL gambar (opsional)" />
            <label className="block text-sm font-bold">
              Atau unggah gambar sampul
              <input name="file" type="file" accept="image/*" className="mt-1" />
            </label>
            {editingProject?.image ? (
              <label className="flex items-center gap-2 text-sm font-semibold text-[#c45c7a]">
                <input type="checkbox" name="clearImage" />
                Hapus gambar sampul
              </label>
            ) : null}
            <div className="flex gap-2">
              <button className="kawaii-btn" disabled={saving}>
                {saving ? "Menyimpan..." : editingProject ? "Simpan perubahan" : "Tambah project"}
              </button>
              {editingProject && (
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="rounded-full bg-white px-4 py-2 font-bold"
                >
                  Batal
                </button>
              )}
            </div>
          </form>
          <div className="space-y-3">
            {(profile.projects || []).length === 0 && (
              <p className="rounded-3xl bg-white p-4 text-sm font-semibold text-[#c45c7a]">Belum ada project.</p>
            )}
            {(profile.projects || []).map((p) => (
              <div key={p.id} className="kawaii-card flex items-center gap-3 rounded-3xl p-3">
                <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-blush-50">
                  {p.image ? (
                    <MediaPreview src={p.image} alt="" className="h-full w-full" />
                  ) : (
                    <span className="font-script text-xl text-[#ee6e9a]">{p.title.slice(0, 1).toUpperCase()}</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display font-semibold">{p.title}</p>
                  <p className="truncate text-xs text-rose">{p.description || "Tanpa deskripsi"}</p>
                </div>
                <button onClick={() => setEditingProject(p)} className="text-sm font-bold text-blush-600">
                  Ubah
                </button>
                <button onClick={() => removeProject(p.id)} className="text-sm font-bold text-rose">
                  Hapus
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "tools" && (
        <div className="kawaii-card mt-6 rounded-blob p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold">Tools yang melayang di beranda</h2>
          </div>
          <form onSubmit={addTool} className="mt-4 grid gap-3 rounded-3xl bg-white p-3 sm:grid-cols-[1fr_auto_auto]">
            <input
              name="toolName"
              value={toolName}
              onChange={(e) => setToolName(e.target.value)}
              placeholder="Nama tool, contoh Laravel"
              required
            />
            <input name="toolIcon" type="file" accept="image/*,.svg" className="text-sm" />
            <button className="kawaii-btn">Tambah tool</button>
          </form>
          <p className="mt-2 text-xs text-[#c45c7a]">Ikon bisa dikosongkan. Kalau namanya sudah dikenal, gambarnya dipasang otomatis.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {profile.tools.map((t) => (
              <div key={t.id} className="flex items-center gap-3 rounded-2xl bg-white p-3">
                <ToolIcon tool={t} size={36} />
                <span className="flex-1 font-semibold">{t.name}</span>
                <button onClick={() => removeTool(t.id)} className="text-sm font-bold text-rose">
                  Hapus
                </button>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => saveProfile()} disabled={saving} className="kawaii-btn mt-4">
            {saving ? "Menyimpan..." : "Simpan tools"}
          </button>
        </div>
      )}

      {tab === "pendidikan" && (
        <div className="kawaii-card mt-6 rounded-[28px] p-5">
          <h2 className="font-display text-xl font-semibold">Riwayat pendidikan</h2>
          <p className="text-sm text-[#c45c7a]">Tampil di beranda, kolom kanan.</p>
          <form onSubmit={addEducation} className="mt-4 grid gap-3 md:grid-cols-2">
            <input name="period" required placeholder="Periode, contoh 2022 — 2025" />
            <input name="school" required placeholder="Nama sekolah" />
            <input name="major" placeholder="Jurusan / jenjang" />
            <input name="note" placeholder="Catatan singkat" />
            <button className="kawaii-btn md:col-span-2" disabled={saving}>
              {saving ? "Menyimpan..." : "Tambah pendidikan"}
            </button>
          </form>
          <div className="mt-4 space-y-2">
            {(profile.education || []).map((item) => (
              <div key={item.id} className="flex items-start gap-3 rounded-2xl bg-white p-3">
                <div className="w-28 shrink-0 font-display text-xs font-bold text-[#ee6e9a]">{item.period}</div>
                <div className="flex-1">
                  <p className="font-semibold">{item.school}</p>
                  <p className="text-xs text-[#c45c7a]">
                    {item.major}
                    {item.note ? ` · ${item.note}` : ""}
                  </p>
                </div>
                <button onClick={() => removeEducation(item.id)} className="text-sm font-bold text-rose-500">
                  Hapus
                </button>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm font-semibold text-[#c45c7a]">
            Setiap tambah atau hapus langsung tersimpan.
          </p>
        </div>
      )}

      {tab === "pengalaman" && (
        <div className="mt-6 space-y-6">
          <div className="kawaii-card rounded-[28px] p-5">
            <h2 className="font-display text-xl font-semibold">Pengalaman organisasi</h2>
            <p className="text-sm text-[#c45c7a]">Tampil di sticky EXPERIENCE halaman Tentang.</p>
            <form onSubmit={addExperience} className="mt-4 grid gap-3 md:grid-cols-2">
              <input name="org" required placeholder="Organisasi, contoh Emailkomp UNS" />
              <input name="role" required placeholder="Jabatan, contoh Creative Economy Staff" />
              <input name="period" placeholder="Periode, contoh 2025" />
              <input name="description" placeholder="Deskripsi singkat" className="md:col-span-2" />
              <button className="kawaii-btn md:col-span-2" disabled={saving}>
                {saving ? "Menyimpan..." : "Tambah pengalaman"}
              </button>
            </form>
            <div className="mt-4 space-y-2">
              {(profile.experience || []).length === 0 && (
                <p className="rounded-2xl bg-white p-3 text-sm font-semibold text-[#c45c7a]">
                  Belum ada pengalaman organisasi.
                </p>
              )}
              {(profile.experience || []).map((item) => (
                <div key={item.id} className="flex items-start gap-3 rounded-2xl bg-white p-3">
                  <div className="w-16 shrink-0 font-display text-xs font-bold text-[#ee6e9a]">{item.period}</div>
                  <div className="flex-1">
                    <p className="font-semibold">{item.org}</p>
                    <p className="text-xs font-bold text-[#c45c7a]">{item.role}</p>
                    {item.description ? <p className="mt-1 text-xs text-[#a05d76]">{item.description}</p> : null}
                  </div>
                  <button onClick={() => removeExperience(item.id)} className="text-sm font-bold text-rose-500">
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="kawaii-card rounded-[28px] p-5">
            <h2 className="font-display text-xl font-semibold">Pengalaman magang</h2>
            <p className="text-sm text-[#c45c7a]">Tampil di sticky INTERNSHIP halaman Tentang.</p>
            <form onSubmit={addInternship} className="mt-4 grid gap-3 md:grid-cols-2">
              <input name="org" required placeholder="Perusahaan, contoh Tiga Serangkai" />
              <input name="role" required placeholder="Posisi, contoh Fullstack Developer Intern" />
              <input name="period" placeholder="Periode, contoh Jan — Jun 2026" />
              <input name="description" placeholder="Deskripsi singkat pekerjaan" className="md:col-span-2" />
              <button className="kawaii-btn md:col-span-2" disabled={saving}>
                {saving ? "Menyimpan..." : "Tambah magang"}
              </button>
            </form>
            <div className="mt-4 space-y-2">
              {(profile.internships || []).length === 0 && (
                <p className="rounded-2xl bg-white p-3 text-sm font-semibold text-[#c45c7a]">
                  Belum ada pengalaman magang.
                </p>
              )}
              {(profile.internships || []).map((item) => (
                <div key={item.id} className="flex items-start gap-3 rounded-2xl bg-white p-3">
                  <div className="w-16 shrink-0 font-display text-xs font-bold text-[#ee6e9a]">{item.period}</div>
                  <div className="flex-1">
                    <p className="font-semibold">{item.org}</p>
                    <p className="text-xs font-bold text-[#c45c7a]">{item.role}</p>
                    {item.description ? <p className="mt-1 text-xs text-[#a05d76]">{item.description}</p> : null}
                  </div>
                  <button onClick={() => removeInternship(item.id)} className="text-sm font-bold text-rose-500">
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm font-semibold text-[#c45c7a]">
            Setiap tambah atau hapus langsung tersimpan, tidak perlu tombol simpan lagi.
          </p>
        </div>
      )}

    </div>
  );
}
