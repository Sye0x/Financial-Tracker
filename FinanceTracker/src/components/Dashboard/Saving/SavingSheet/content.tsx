import { Button } from "@/components/ui/button";
import { CardContent } from "@/components/ui/card";
import {
  Pencil,
  Trash2,
  ArrowUpNarrowWide,
  ArrowDownNarrowWide,
  Plus,
  Minus,
} from "lucide-react";

type Saving = {
  id: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  title: string;
  savingAmount: string;
  saved: string;
};

type ContentProps = {
  amountSortAsc: boolean;
  setAmountSortAsc: (value: boolean) => void;
  handlePageChange: (page: number) => void;
  pageNumber: number | undefined;
  searchSavings: Saving[];
  isPaginatedLoading: boolean;
  paginatedSavings: Saving[];
  budget:
    | {
        currency: string;
      }
    | undefined;
  openEdit: (saving: {
    id: string;
    title: string;
    savingAmount: string;
  }) => void;
  openAddAmount: (saving: {
    id: string;
    saved: string;
    checkSaved: string;
    maxSaving: string;
    opt: string;
  }) => void;
  handleDelete: (expenseId: string) => void;
  search: string;
};

function SavingRow({
  sav,
  budget,
  openEdit,
  openAddAmount,
  handleDelete,
}: {
  sav: Saving;
  budget: { currency: string } | undefined;
  openEdit: ContentProps["openEdit"];
  openAddAmount: ContentProps["openAddAmount"];

  handleDelete: ContentProps["handleDelete"];
}) {
  return (
    <tr className="border-b transition-colors hover:bg-muted/40">
      <td className="p-4 font-medium">{sav.title}</td>

      <td className="p-4 text-left font-semibold">
        {budget?.currency}
        <span> {Number(sav.savingAmount).toLocaleString()}</span>
      </td>
      <td className="p-4 text-left font-semibold text-green-500">
        +{budget?.currency}
        <span> {Number(sav.saved).toLocaleString()}</span>
      </td>
      <td className="flex justify-center p-4">
        <div className="flex items-center justify-start gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 cursor-pointer rounded-lg"
            onClick={() =>
              openAddAmount({
                id: sav.id,
                saved: sav.saved,
                checkSaved: sav.saved,
                maxSaving: sav.savingAmount,
                opt: "+",
              })
            }
          >
            <Plus className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 cursor-pointer rounded-lg"
            onClick={() =>
              openAddAmount({
                id: sav.id,
                saved: sav.saved,
                checkSaved: sav.saved,
                maxSaving: sav.savingAmount,
                opt: "-",
              })
            }
          >
            <Minus className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 cursor-pointer rounded-lg"
            onClick={() =>
              openEdit({
                id: sav.id,
                title: sav.title,
                savingAmount: sav.savingAmount,
              })
            }
          >
            <Pencil className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 cursor-pointer rounded-lg"
            onClick={() => handleDelete(sav.id)}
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
  searchSavings,
  isPaginatedLoading,
  paginatedSavings,
  budget,
  openEdit,
  handleDelete,
  search,
  openAddAmount,
}: ContentProps) {
  const rowProps = { budget, openEdit, handleDelete, openAddAmount };

  const renderBody = () => {
    if (search && searchSavings.length > 0) {
      return searchSavings.map((sav) => (
        <SavingRow key={sav.id} sav={sav} {...rowProps} />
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

    if (search && searchSavings.length === 0) {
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

    if (paginatedSavings.length === 0) {
      return (
        <tr>
          <td
            colSpan={5}
            className="p-8 text-center text-sm text-muted-foreground"
          >
            No savings yet. Click + to add one.
          </td>
        </tr>
      );
    }

    return paginatedSavings.map((sav) => (
      <SavingRow key={sav.id} sav={sav} {...rowProps} />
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
                  Saving Goal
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
                  Saved
                </th>
                <th className="h-14 px-4 text-center text-sm font-medium">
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
