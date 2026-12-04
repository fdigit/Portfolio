export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex-1 flex flex-col animate-in fade-in duration-200">
            {children}
        </div>
    );
}
