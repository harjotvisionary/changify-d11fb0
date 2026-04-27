import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function AuthCard({
  title,
  description,
  children,
}: React.PropsWithChildren<{ title: string; description: string }>) {
  return (
    <Card className="border-border/60 bg-card/90 shadow-[0_20px_70px_-30px_hsl(var(--primary)/0.24)]">
      <CardHeader>
        <CardTitle className="font-display text-3xl font-bold text-foreground">{title}</CardTitle>
        <CardDescription className="text-base leading-7 text-muted-foreground">{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
