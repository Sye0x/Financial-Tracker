import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useSearch, useNavigate } from "@tanstack/react-router";

import { Card } from "@/components/ui/card";

import type { RootState } from "../../../state/store";

import {
  useAddExpense,
  useRemoveExpense,
  useEditExpense,
  useGetPaginatedExpenses,
} from "@/api/expense/expenseQueries";

import validateForm from "@/utilities/expenseSheet/expenseValidate";
import Header from "./ExpenseSheet/header";
import Content from "./ExpenseSheet/content";
import Footer from "./ExpenseSheet/footer";
import EditExpense from "./ExpenseSheet/editExpense";

type FormState = {
  title: string;
  category: string;
  amount: string;
};

type ErrorState = {
  title: string;
  category: string;
  amount: string;
};

const emptyForm: FormState = {
  title: "",
  category: "",
  amount: "",
};

const emptyErrors: ErrorState = {
  title: "",
  category: "",
  amount: "",
};

export default function ExpenseSheet() {
  const navigate = useNavigate();

  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [addForm, setAddForm] = useState<FormState>(emptyForm);
  const [addErrors, setAddErrors] = useState<ErrorState>(emptyErrors);
  const [editForm, setEditForm] = useState<FormState>(emptyForm);
  const [editErrors, setEditErrors] = useState<ErrorState>(emptyErrors);
  const [editId, setEditId] = useState<string | null>(null);
  const [amountSortAsc, setAmountSortAsc] = useState(true);
  const [totalNumberofPages, setTotalNumberOfPages] = useState(0);
  const [search, setSearch] = useState("");

  const addExpenseMutation = useAddExpense();
  const removeExpenseMutation = useRemoveExpense();
  const editExpenseMutation = useEditExpense();

  const { pageNumber, amountSort, dateSortAsc } = useSearch({
    from: "/dashboard",
  });

  const budget = useSelector((state: RootState) => state.budget);
  const { data: expenses, isLoading } = useGetPaginatedExpenses({
    budgetId: budget?.id || "",
    pageNumber: pageNumber?.toString() || "1",
    amountSortAsc: amountSortAsc ? "asc" : "desc",
    search: search,
  });

  useEffect(() => {
    if (!budget?.id && !(expenses?.expenses && expenses?.expenses.length > 0))
      return;

    setTotalNumberOfPages(Math.ceil(expenses?.totalExpenses / 5) || 0);
  }, [expenses, budget?.id]);

  async function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { title, category, amount } = addForm;

    const { errors, hasError } = validateForm(addForm);

    setAddErrors(errors);

    if (hasError) return;

    try {
      await addExpenseMutation.mutateAsync({
        budgetId: budget?.id || "",
        title: title,
        amount: amount,
        category: category,
        date: new Date().toDateString(),
      });

      setAddForm(emptyForm);
      setAddErrors(emptyErrors);
      setAddOpen(false);
    } catch (error) {
      console.error(error);
    }
  }

  function openEdit({
    id,
    title,
    category,
    amount,
  }: {
    id: string;
    title: string;
    category: string;
    amount: string;
  }) {
    setEditId(id);
    setEditForm({ title, category, amount });
    setEditErrors(emptyErrors);
    setEditOpen(true);
  }

  async function handleEdit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { errors, hasError } = validateForm(editForm);
    setEditErrors(errors);
    if (hasError) return;

    try {
      await editExpenseMutation.mutateAsync({
        budgetId: budget?.id || "",
        expenseId: editId!,
        title: editForm.title,
        category: editForm.category,
        amount: editForm.amount,
      });
      setEditOpen(false);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleDelete(expenseId: string) {
    try {
      await removeExpenseMutation.mutateAsync({
        budgetId: budget?.id || "",
        expenseId,
      });
    } catch (error) {
      console.error(error);
    }
  }

  const handlePageChange = (newPage: number) => {
    if (
      amountSortAsc === (amountSort === "asc") &&
      newPage === Number(pageNumber)
    )
      return;

    navigate({
      to: "/dashboard",
      search: (prev) => ({
        ...prev,
        pageNumber: newPage.toString(),
        amountSort: amountSortAsc ? "asc" : "desc",
        dateSortAsc: dateSortAsc ? "asc" : "desc",
      }),
    });
  };

  return (
    <Card className="flex h-full flex-col rounded-3xl border shadow-sm">
      <Header
        search={search}
        setSearch={setSearch}
        addOpen={addOpen}
        setAddOpen={setAddOpen}
        addForm={addForm}
        setAddForm={setAddForm}
        addErrors={addErrors}
        handleAdd={handleAdd}
        addExpenseMutation={addExpenseMutation}
      />
      <EditExpense
        editOpen={editOpen}
        setEditOpen={setEditOpen}
        setEditForm={setEditForm}
        editErrors={editErrors}
        editExpenseMutation={editExpenseMutation}
        editForm={editForm}
        handleEdit={handleEdit}
      />
      <Content
        amountSortAsc={amountSortAsc}
        setAmountSortAsc={setAmountSortAsc}
        handlePageChange={handlePageChange}
        pageNumber={Number(pageNumber)}
        searchExpenses={expenses?.expenses || []}
        paginatedExpenses={expenses?.expenses || []}
        isPaginatedLoading={isLoading}
        budget={budget}
        openEdit={openEdit}
        handleDelete={handleDelete}
        search={search}
      />
      <Footer
        pageNumber={Number(pageNumber)}
        totalPages={totalNumberofPages}
        isLoading={isLoading}
        expenses={expenses}
        handlePageChange={handlePageChange}
      />
    </Card>
  );
}
