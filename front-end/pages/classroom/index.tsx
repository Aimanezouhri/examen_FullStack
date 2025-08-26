import Head from "next/head";
import { GetStaticProps } from "next";
import { useEffect, useState } from "react";
import { useTranslation } from "next-i18next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import type { User } from "@types";
import ClassroomForm from "@components/classroom/ClassroomForm";
import ClassroomService from "@services/ClassroomService";
import Header from "@components/header";

const Classrooms: React.FC = () => {
  const { t } = useTranslation("common");
  const [user, setUser] = useState<User | null>(null);
  const [checkedAuth, setCheckedAuth] = useState(false);

  const [createdId, setCreatedId] = useState<number | null>(null);

  const [createError, setCreateError] = useState<
    "duplicate" | "generic" | null
  >(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("loggedInUser");
    if (raw) setUser(JSON.parse(raw));
    setCheckedAuth(true);
  }, []);

  const isAdmin = !!user && user.role === "admin";

  return (
    <>
      <Head>
        <title>{t("classroom.title")}</title>
      </Head>
      <Header />

      <h1 className="text-2xl font-semibold mb-4">{t("classroom.title")}</h1>

      {checkedAuth && !isAdmin && (
        <div className="mb-4 rounded-lg p-3 bg-red-100 text-red-800 border border-red-300">
          {t("classroom.error.notAuthorized")}
        </div>
      )}

      {createError === "duplicate" && (
        <div className="mb-4 rounded-lg p-3 bg-red-100 text-red-800 border border-red-300">
          {t("classroom.error.duplicate")}
        </div>
      )}

      {createError === "generic" && (
        <div className="mb-4 rounded-lg p-3 bg-red-100 text-red-800 border border-red-300">
          {t("classroom.error.generic")}
        </div>
      )}

      {createdId !== null && (
        <div className="mb-4 rounded-lg p-3 bg-green-100 text-green-800 border border-green-300">
          {t("classroom.success", { id: createdId })}
        </div>
      )}

      {isAdmin && (
        <div className="max-w-md mt-4">
          <ClassroomForm
            onSubmit={async ({ name }) => {
              setCreatedId(null);
              setCreateError(null);

              const resp = await ClassroomService.createClassroom({ name });

              if (resp.status === 409) {
                setCreateError("duplicate");
                throw new Error("DUPLICATE");
              }
              if (!resp.ok) {
                setCreateError("generic");
                throw new Error("DUPLICATE");
              }

              const created: { id: number; name: string } = await resp.json();
              setCreatedId(created.id);
            }}
          />
        </div>
      )}
    </>
  );
};

export const getStaticProps: GetStaticProps = async ({ locale }) => ({
  props: {
    ...(await serverSideTranslations(locale ?? "en", ["common"])),
  },
  revalidate: 60,
});

export default Classrooms;
