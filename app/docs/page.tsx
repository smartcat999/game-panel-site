import { notFound } from "next/navigation";
import { DocArticleView } from "./_components/DocArticleView";
import { getDefaultDoc } from "./_lib/docs";

export default function DocsIndexPage() {
  const doc = getDefaultDoc();
  if (!doc) notFound();
  return <DocArticleView doc={doc} />;
}
