import { StateSchema } from "@/app/providers/StoreProvider";

export const getAddCommentData = (state: StateSchema) => state?.addCommentForm?.text;
