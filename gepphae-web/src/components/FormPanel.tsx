
interface FormPanelProps {
    title: string;
    children: React.ReactNode;
}

export function FormPanel({ title, children }: FormPanelProps) {
    return (
        <div className="flex flex-col gap-4 p-6 rounded-lg border border-gray-100 shadow-xl">
            <h2 className="text-2xl font-bold">{title}</h2>
            {children}
        </div>
    )
}