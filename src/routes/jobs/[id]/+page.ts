import { catalog } from "../../../lib/jobs";
export const entries = () => catalog.map((j) => ({ id: j.id }));
export function load({ params }: { params: { id: string } }) {
  return { id: params.id };
}
