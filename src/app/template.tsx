export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex-1 flex flex-col animate-editorial-rise">
            {children}
        </div>
    );
}
