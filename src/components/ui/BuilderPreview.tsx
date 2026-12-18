import {
  ChevronDown,
  LayoutTemplate,
  Monitor,
  MousePointer2,
  Plus,
  Smartphone,
  Sparkles,
} from 'lucide-react'

export function BuilderPreview() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-lavender-glow blur-2xl" />
      <div className="overflow-hidden rounded-[2rem] border border-white bg-white p-2 shadow-soft">
        <div className="overflow-hidden rounded-[1.55rem] border border-line bg-[#F4F3EF]">
          <div className="flex h-12 items-center justify-between border-b border-line bg-white px-4">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-[#EF9A99]" />
              <span className="size-2.5 rounded-full bg-[#F1CB70]" />
              <span className="size-2.5 rounded-full bg-[#8ED3A7]" />
            </div>
            <div className="hidden items-center gap-1 rounded-lg border border-line bg-ivory px-3 py-1 text-[10px] font-medium text-muted sm:flex">
              loomaproject.com
            </div>
            <div className="flex items-center gap-2 text-muted">
              <Monitor size={14} />
              <Smartphone size={14} />
            </div>
          </div>

          <div className="grid min-h-[430px] grid-cols-[72px_1fr] sm:grid-cols-[150px_1fr]">
            <aside className="border-r border-line bg-white p-3 sm:p-4">
              <div className="mb-5 flex items-center gap-2 text-xs font-semibold text-ink">
                <Sparkles size={14} className="text-lavender-500" />
                <span className="hidden sm:inline">LOOMA</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 rounded-lg bg-lavender-50 px-2.5 py-2 text-[10px] font-medium text-lavender-600">
                  <LayoutTemplate size={13} />
                  <span className="hidden sm:inline">Sections</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[10px] text-muted">
                  <Plus size={13} />
                  <span className="hidden sm:inline">Add block</span>
                </div>
              </div>
            </aside>

            <div className="relative overflow-hidden bg-[#ECEBE7] p-3 sm:p-6">
              <div className="absolute right-3 top-3 z-10 flex items-center gap-1 rounded-lg border border-line bg-white px-2.5 py-1.5 text-[9px] font-medium text-muted shadow-sm">
                Desktop <ChevronDown size={11} />
              </div>

              <div className="mx-auto max-w-xl overflow-hidden rounded-xl bg-white shadow-card">
                <div className="flex items-center justify-between px-4 py-3">
                  <div className="text-[9px] font-bold tracking-[0.14em] text-ink">
                    NORTH &amp; CO.
                  </div>
                  <div className="flex gap-2">
                    <span className="h-1 w-5 rounded-full bg-line" />
                    <span className="h-1 w-5 rounded-full bg-line" />
                  </div>
                </div>
                <div className="grid min-h-[300px] grid-cols-1 items-center gap-5 bg-lavender-glow px-6 py-8 sm:grid-cols-[1.1fr_0.9fr]">
                  <div>
                    <div className="mb-3 h-2 w-16 rounded-full bg-lavender-500/30" />
                    <div className="mb-2 h-6 w-full rounded-md bg-ink" />
                    <div className="mb-5 h-6 w-3/4 rounded-md bg-ink" />
                    <div className="space-y-1.5">
                      <div className="h-1.5 w-full rounded-full bg-muted/20" />
                      <div className="h-1.5 w-4/5 rounded-full bg-muted/20" />
                    </div>
                    <div className="mt-5 h-7 w-24 rounded-lg bg-lavender-500" />
                  </div>
                  <div className="relative aspect-[4/3] rounded-2xl bg-sky-300/70">
                    <div className="absolute -bottom-3 -right-3 size-16 rounded-2xl bg-lavender-500/20" />
                    <div className="absolute left-1/2 top-1/2 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/75" />
                  </div>
                </div>
              </div>

              <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 text-[9px] font-medium text-muted shadow-card">
                <MousePointer2 size={12} className="text-lavender-500" />
                Product preview
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
