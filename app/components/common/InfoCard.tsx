import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";

interface InfoCardProps {
  icon: LucideIcon;
  title: string;
  items: string[];
  iconColor?: string;
  iconBgColor?: string;
}

export function InfoCard({
  icon: Icon,
  title,
  items,
  iconColor = "text-amber-600",
  iconBgColor = "bg-amber-100",
}: InfoCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <div className={`w-12 h-12 ${iconBgColor} rounded-lg flex items-center justify-center`}>
            <Icon className={`w-6 h-6 ${iconColor}`} />
          </div>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className={`${iconColor} font-bold mt-1`}>•</span>
              <span className="text-gray-700">{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
