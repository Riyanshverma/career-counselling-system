import json
from typing import Dict, List
from langchain_core.documents import Document

def create_documents_from_categories(categories: List[Dict]) -> List[Document]:
    documents: List[Document] = []

    for category in categories:
        category_json = json.dumps(category, ensure_ascii=False)

        index_text = "\n".join([
            f"Category: {category.get('category_name','')}",
            f"Description: {category.get('category_description','')}",
            "Job interests:",
            "\n".join([f"- {x}" for x in category.get("job_interests", [])]),
        ]).strip()

        documents.append(
            Document(
                page_content=index_text,
                metadata={
                    "category_name": category.get("category_name", ""),
                    "source": "knowledge-base.txt",
                    "full_object_json": category_json,
                },
            )
        )

    return documents

def build_context_from_docs(docs: List[Document]) -> str:
    return "\n\n".join([doc.metadata.get("full_object_json", "") for doc in docs if doc.metadata.get("full_object_json")])