import PaginationComponent from "@/components/reuseables/pagination";
import { CardFooter } from "@/components/ui/card";

type SavingResponse = {
  savings: any[];
  totalSavings: number;
  totalSavingAmount: number;
};

type FooterProps = {
  totalPages: number;
  pageNumber: number;
  isLoading: boolean;
  savings: SavingResponse | undefined;
  handlePageChange: (page: number) => void;
};

export default function Footer({
  totalPages,
  pageNumber,
  isLoading,
  savings,
  handlePageChange,
}: FooterProps) {
  const totalSavings = savings?.totalSavings ?? 0;
  const rangeStart = (Number(pageNumber) - 1) * 5 + 1;
  const rangeEnd =
    rangeStart + 4 > totalSavings ? totalSavings : rangeStart + 4;

  return (
    <CardFooter className="justify-between text-sm text-muted-foreground">
      <span className="px-2">
        Page {pageNumber} of {isLoading ? "..." : totalPages.toString()}
      </span>
      <div className="flex items-center gap-2">
        <PaginationComponent
          totalPages={totalPages}
          pageNumber={Number(pageNumber)}
          nextPage={() =>
            handlePageChange(Math.min(Number(pageNumber) + 1, totalPages))
          }
          prevPage={() => handlePageChange(Math.max(Number(pageNumber) - 1, 1))}
          onPageChange={handlePageChange}
        />
      </div>
      <span>
        Entries {isLoading ? "..." : rangeStart.toString()}-
        {isLoading ? "..." : rangeEnd.toString()} of{" "}
        {isLoading ? "..." : totalSavings.toString()}
      </span>
    </CardFooter>
  );
}
