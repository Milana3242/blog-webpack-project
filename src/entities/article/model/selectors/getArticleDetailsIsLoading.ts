import { StateSchema } from "@/app/providers/StoreProvider";

export const getArticleDetailIsLoading = (state: StateSchema) => state.articleDetails?.isLoading;
