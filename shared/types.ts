import { z } from "zod";
import { paginationQuerySchema } from "./schemas";

export type PaginationQuery = z.infer<typeof paginationQuerySchema>;
