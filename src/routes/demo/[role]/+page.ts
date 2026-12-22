import { roles } from "../../../lib/jobs";
export const entries = () =>
  [...roles, "tour"].map((r) => ({ role: r.toLowerCase() }));
export function load({ params }: { params: { role: string } }) {
  return { role: params.role };
}
