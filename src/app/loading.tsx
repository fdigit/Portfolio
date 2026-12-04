export default function LoadingPage() {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-surface/85 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <span className="type-label-md text-on-surface-variant">LOADING</span>
            </div>
        </div>
    );
}
