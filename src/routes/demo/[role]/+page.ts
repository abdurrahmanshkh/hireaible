import { roles } from "../../../lib/jobs";
export const entries = () => roles.map((r) => ({ role: r.toLowerCase() }));
export function load({ params }: { params: { role: string } }) {
  return { role: params.role };
}
