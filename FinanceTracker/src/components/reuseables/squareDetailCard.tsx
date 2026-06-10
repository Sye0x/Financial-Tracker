import type { cardParams } from "@/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function DetailCard(param: cardParams) {
  return (
    <Card className="flex h-60 w-full justify-between rounded-3xl transition-all duration-300">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-2">
        <div>
          <CardTitle className="text-lg font-semibold">
            {param.heading}
          </CardTitle>

          <p className="text-sm text-muted-foreground"> {param.subHeading}</p>
        </div>
      </CardHeader>

      {/* Card Content */}
      <CardContent>
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          {param.currency}

          <span> {Number(param.amount).toLocaleString()}</span>
        </h2>
      </CardContent>

      <CardFooter className="text-[0.8rem] font-bold text-muted-foreground">
        <p>{param.footerNote}</p>
      </CardFooter>
    </Card>
  );
}
