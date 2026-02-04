interface NavTitleProp {
  title: string;
  className?: string;
}

export function NavTitle ({title, className}: NavTitleProp) {
    return (
        <h3 className={className}>{title}</h3>
    )
}