import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import {
  Pencil,
  Trash2,
  ArrowUpNarrowWide,
  ArrowDownNarrowWide,
} from "lucide-react";

type Expense = {
  id: string;
  budgetId: string;
  createdAt: string;
  updatedAt: string;
  title: string;
  amount: string;
  category: string;
  date: string;
};

type ContentProps = {
  amountSortAsc: boolean;
  setAmountSortAsc: (value: boolean) => void;
  handlePageChange: (page: number) => void;
  pageNumber: number | undefined;
  searchExpenses: Expense[];
  isPaginatedLoading: boolean;
  paginatedExpenses: Expense[];
  budget:
    | {
        currency: string;
      }
    | undefined;
  openEdit: (expense: {
    id: string;
    title: string;
    category: string;
    amount: string;
  }) => void;
  handleDelete: (expenseId: string) => void;
  search: string;
};

function ExpenseRow({
  exp,
  budget,
  openEdit,
  handleDelete,
}: {
  exp: Expense;
  budget: { currency: string } | undefined;
  openEdit: ContentProps["openEdit"];
  handleDelete: ContentProps["handleDelete"];
}) {
  const formattedDate = new Date(exp.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return (
    <tr className="border-b transition-colors hover:bg-muted/40">
      <td className="p-4 font-medium">{exp.title}</td>
      <td className="p-4 text-muted-foreground">{exp.category}</td>
      <td className="p-4 text-muted-foreground">{formattedDate}</td>
      <td className="p-4 text-left font-semibold text-red-500">
        -{budget?.currency}
        <span> {Number(exp.amount).toLocaleString()}</span>
      </td>
      <td className="p-4 text-left">
        <div className="flex items-center justify-start gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 cursor-pointer rounded-lg"
            onClick={() =>
              openEdit({
                id: exp.id,
                amount: exp.amount,
                category: exp.category,
                title: exp.title,
              })
            }
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 cursor-pointer rounded-lg"
            onClick={() => handleDelete(exp.id)}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </td>
    </tr>
  );
}

export default function Content({
  amountSortAsc,
  setAmountSortAsc,
  handlePageChange,
  searchExpenses,
  isPaginatedLoading,
  paginatedExpenses,
  budget,
  openEdit,
  handleDelete,
  search,
}: ContentProps) {
  const rowProps = { budget, openEdit, handleDelete };

  const renderBody = () => {
    if (search && searchExpenses.length > 0) {
      return searchExpenses.map((exp) => (
        <ExpenseRow key={exp.id} exp={exp} {...rowProps} />
      ));
    }

    if (isPaginatedLoading) {
      return (
        <tr>
          <td
            colSpan={5}
            className="p-8 text-center text-sm text-muted-foreground"
          >
            Loading...
          </td>
        </tr>
      );
    }

    if (search && searchExpenses.length === 0) {
      return (
        <tr>
          <td
            colSpan={5}
            className="p-8 text-center text-sm text-muted-foreground"
          >
            No results found for "{search}".
          </td>
        </tr>
      );
    }

    if (paginatedExpenses.length === 0) {
      return (
        <tr>
          <td
            colSpan={5}
            className="p-8 text-center text-sm text-muted-foreground"
          >
            No expenses yet. Click + to add one.
          </td>
        </tr>
      );
    }

    return paginatedExpenses.map((exp) => (
      <ExpenseRow key={exp.id} exp={exp} {...rowProps} />
    ));
  };

  return (
    <CardContent className="flex-1">
      <div className="h-96 overflow-hidden rounded-2xl border">
        <div className="h-full overflow-y-auto">
          <table className="w-full border-collapse">
            <thead className="bg-muted/50">
              <tr className="border-b">
                <th className="h-14 w-120 px-4 text-left text-sm font-medium">
                  Title
                </th>
                <th className="h-14 w-90 px-4 text-left text-sm font-medium">
                  Category
                </th>
                <th className="h-14 w-90 px-4 text-left text-sm font-medium">
                  Date
                </th>
                <th className="flex h-14 w-90 items-center justify-start gap-2 px-4 text-right text-sm font-medium">
                  {amountSortAsc ? (
                    <ArrowUpNarrowWide
                      className="size-4.5 cursor-pointer text-muted-foreground hover:text-green-400"
                      onClick={() => {
                        setAmountSortAsc(false);
                        handlePageChange(1);
                      }}
                    />
                  ) : (
                    <ArrowDownNarrowWide
                      className="size-4.5 cursor-pointer text-muted-foreground hover:text-red-400"
                      onClick={() => {
                        setAmountSortAsc(true);
                        handlePageChange(1);
                      }}
                    />
                  )}
                  Amount
                </th>
                <th className="h-14 px-4 text-left text-sm font-medium">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="h-full">{renderBody()}</tbody>
          </table>
        </div>
      </div>
    </CardContent>
  );
}
