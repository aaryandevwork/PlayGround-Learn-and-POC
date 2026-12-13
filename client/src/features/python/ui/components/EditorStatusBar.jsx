
const EditorStatusBar = () => {
  return (
    <div className="h-6 px-4 bg-[#0F172A] border-t border-slate-800/80 flex items-center justify-between text-slate-400 font-mono text-[11px] shrink-0 select-none">
      <div className="flex items-center gap-4">
        <span>Spaces: 4</span>
        <span>UTF-8</span>

        <span className="text-emerald-400 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Ready
        </span>
      </div>

      <span className="text-slate-500">CPython Runtime</span>
    </div>
  );
};

export default EditorStatusBar;
