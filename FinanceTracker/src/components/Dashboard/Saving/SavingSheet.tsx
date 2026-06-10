import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useSearch, useNavigate } from "@tanstack/react-router";

import { Card } from "@/components/ui/card";

import type { RootState } from "../../../state/store";

import validateForm from "@/utilities/savingSheet/savingValidate";
import savedValidateForm from "@/utilities/savingSheet/savedValidate";
import Header from "./SavingSheet/header";
import Content from "./SavingSheet/content";
import Footer from "./SavingSheet/footer";
import {
  useGetPaginatedSaving,
  useAddSaving,
  useRemoveSaving,
  useEditSaving,
  useEditSaved,
} from "@/api/saving/savingQueries";
import EditSaving from "./SavingSheet/editSaving";
import EditSaved from "./SavingSheet/savedEdit";

type FormState = {
  title: string;
  savingAmount: string;
};

type ErrorState = {
  title: string;
  savingAmount: string;
};

const emptyForm: FormState = {
  title: "",
  savingAmount: "",
};

const emptyErrors: ErrorState = {
  title: "",
  savingAmount: "",
};

type SavedFormState = {
  saved: string;
  checkSaved: string;
  maxSaving: string;
  opt: string;
};

type SavedErrorState = {
  saved: string;
  checkSaved: string;
  maxSaving: string;
  opt: string;
};

const savedemptyForm: SavedFormState = {
  saved: "",
  checkSaved: "",
  maxSaving: "",
  opt: "",
};

const savedEmptyErrors: SavedErrorState = {
  saved: "",
  checkSaved: "",
  maxSaving: "",
  opt: "",
};

export default function SavingSheet() {
  const navigate = useNavigate();

  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editSavedOpen, setSavedEditOpen] = useState(false);
  const [addForm, setAddForm] = useState<FormState>(emptyForm);
  const [addErrors, setAddErrors] = useState<ErrorState>(emptyErrors);
  const [editForm, setEditForm] = useState<FormState>(emptyForm);
  const [editSavedForm, setEditSavedForm] =
    useState<SavedFormState>(savedemptyForm);
  const [editErrors, setEditErrors] = useState<ErrorState>(emptyErrors);
  const [editSavedErrors, setEditSavedErrors] =
    useState<SavedErrorState>(savedEmptyErrors);
  const [editId, setEditId] = useState<string | null>(null);
  const [addAmountId, setaddAmountId] = useState<string | null>(null);
  const [amountSortAsc, setAmountSortAsc] = useState(true);
  const [totalNumberofPages, setTotalNumberOfPages] = useState(0);
  const [search, setSearch] = useState("");

  const addSavingMutation = useAddSaving();
  const removeSavingMutation = useRemoveSaving();
  const editSavingMutation = useEditSaving();
  const editSavedMutation = useEditSaved();

  const { pageNumber, amountSort, dateSortAsc } = useSearch({
    from: "/dashboard",
  });

  const user = useSelector((state: RootState) => state.user);
  const budget = useSelector((state: RootState) => state.budget);
  const { data: savingData, isLoading } = useGetPaginatedSaving({
    userId: user?.id || "",
    pageNumber: pageNumber?.toString() || "1",
    amountSortAsc: amountSortAsc ? "asc" : "desc",
    search: search,
  });

  useEffect(() => {
    if (!user?.id && !(savingData?.savings && savingData?.savings.length > 0))
      return;

    setTotalNumberOfPages(Math.ceil(savingData?.totalSavings / 5) || 0);
  }, [savingData, user?.id]);

  async function handleAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { title, savingAmount } = addForm;

    const { errors, hasError } = validateForm(addForm);

    setAddErrors(errors);

    if (hasError) return;

    try {
      await addSavingMutation.mutateAsync({
        userId: user?.id || "",
        title: title,
        savingAmount: savingAmount,
      });

      setAddForm(emptyForm);
      setAddErrors(emptyErrors);
      setAddOpen(false);
    } catch (error) {
      console.error(error);
    }
  }

  function openAddAmount({
    id,
    saved,
    checkSaved,
    maxSaving,
    opt,
  }: {
    id: string;
    saved: string;
    checkSaved: string;
    maxSaving: string;
    opt: string;
  }) {
    setaddAmountId(id);
    setEditSavedForm({ saved, opt, checkSaved, maxSaving });
    setEditSavedErrors(savedEmptyErrors);
    setSavedEditOpen(true);
  }

  async function handleSavedAmount(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { errors, hasError } = savedValidateForm(editSavedForm);
    setEditSavedErrors(errors);
    if (hasError) return;

    try {
      await editSavedMutation.mutateAsync({
        savingId: addAmountId!,
        saved: editSavedForm.saved,
        opt: editSavedForm.opt,
      });
      setSavedEditOpen(false);
    } catch (error) {
      console.error(error);
    }
  }

  function openEdit({
    id,
    title,
    savingAmount,
  }: {
    id: string;
    title: string;
    savingAmount: string;
  }) {
    setEditId(id);
    setEditForm({ title, savingAmount });
    setEditErrors(emptyErrors);
    setEditOpen(true);
  }

  async function handleEdit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { errors, hasError } = validateForm(editForm);
    setEditErrors(errors);
    if (hasError) return;

    try {
      await editSavingMutation.mutateAsync({
        userId: user?.id || "",
        savingId: editId!,
        title: editForm.title,
        savingAmount: editForm.savingAmount,
      });
      setEditOpen(false);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleDelete(savingId: string) {
    try {
      await removeSavingMutation.mutateAsync({
        userId: user?.id || "",
        savingId,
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
        addSavingMutation={addSavingMutation}
      />
      <EditSaving
        editOpen={editOpen}
        setEditOpen={setEditOpen}
        setEditForm={setEditForm}
        editErrors={editErrors}
        editSavingMutation={editSavingMutation}
        editForm={editForm}
        handleEdit={handleEdit}
      />
      <EditSaved
        editOpen={editSavedOpen}
        setEditOpen={setSavedEditOpen}
        setEditForm={setEditSavedForm}
        editErrors={editSavedErrors}
        handleEdit={handleSavedAmount}
        editSavedMutation={editSavedMutation}
        editForm={editSavedForm}
      />
      <Content
        amountSortAsc={amountSortAsc}
        handleDelete={handleDelete}
        setAmountSortAsc={setAmountSortAsc}
        handlePageChange={handlePageChange}
        pageNumber={Number(pageNumber)}
        searchSavings={savingData?.savings || []}
        paginatedSavings={savingData?.savings || []}
        isPaginatedLoading={isLoading}
        budget={budget}
        openAddAmount={openAddAmount}
        openEdit={openEdit}
        search={search}
      />
      <Footer
        pageNumber={Number(pageNumber)}
        totalPages={totalNumberofPages}
        isLoading={isLoading}
        savings={savingData}
        handlePageChange={handlePageChange}
      />
    </Card>
  );
}
