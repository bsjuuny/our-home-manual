interface Props {
  icon: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export default function EmptyState({ icon, title, description, action }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center bg-white/40 backdrop-blur-sm border border-white/60 rounded-3xl animate-in fade-in zoom-in duration-500 shadow-sm">
      <div className="text-5xl mb-5 drop-shadow-sm bg-white w-20 h-20 flex items-center justify-center rounded-3xl shadow-sm">
        {icon}
      </div>
      <h3 className="font-black text-lg text-slate-800 tracking-tight">{title}</h3>
      {description && <p className="text-sm text-slate-500 font-medium mt-2 max-w-[250px] leading-relaxed">{description}</p>}
      {action && <div className="mt-8 w-full max-w-[200px]">{action}</div>}
    </div>
  );
}
