import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type PaginationComponentProps = {
  totalPages: number;
  pageNumber: number;
  nextPage: () => void;
  prevPage: () => void;
  onPageChange?: (page: number) => void;
};

export default function PaginationComponent({
  totalPages,
  pageNumber,
  nextPage,
  prevPage,
  onPageChange,
}: PaginationComponentProps) {
  const getVisiblePages = () => {
    // Show all pages if 3 or fewer
    if (totalPages <= 3) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    let start = pageNumber - 1;
    let end = pageNumber + 1;

    if (start < 1) {
      start = 1;
      end = 3;
    } else if (end > totalPages) {
      end = totalPages;
      start = totalPages - 2;
    }

    const pages: (number | string)[] = [];

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages) {
      pages.push("ellipsis");
    }
    if (end === totalPages) {
      pages.unshift("ellipsis");
    }

    return pages;
  };

  const visiblePages = getVisiblePages();

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            onClick={prevPage}
            aria-disabled={pageNumber === 1}
            className={
              pageNumber === 1
                ? "pointer-events-none opacity-50"
                : "cursor-pointer"
            }
          />
        </PaginationItem>

        {visiblePages.map((page) =>
          typeof page === "string" ? (
            <PaginationItem key={page}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={page}>
              <PaginationLink
                onClick={() => onPageChange?.(page)}
                isActive={page === pageNumber}
                className="cursor-pointer"
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ),
        )}

        <PaginationItem>
          <PaginationNext
            onClick={nextPage}
            aria-disabled={pageNumber === totalPages}
            className={
              pageNumber === totalPages
                ? "pointer-events-none opacity-50"
                : "cursor-pointer"
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
