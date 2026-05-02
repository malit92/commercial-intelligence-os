import Card, { CardLabel } from "./Card";

interface Props {
  themes: string[];
}

export default function WinThemesPanel({ themes }: Props) {
  return (
    <Card>
      <CardLabel>Win Themes (draft)</CardLabel>
      <ul className="space-y-2 text-sm">
        {themes.map((t, i) => (
          <li key={i} className="flex gap-3 text-slate-300">
            <span aria-hidden="true" className="text-accent-teal">▸</span>
            <span className="leading-relaxed">{t}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
