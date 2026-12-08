import { Briefcase, Bus, Crown, Landmark, MapPinned, PartyPopper, Plane, School, Users, type LucideProps } from "lucide-react";
import type { ServiceIcon as ServiceIconName } from "@/types";

const map = {
  bus: Bus,
  plane: Plane,
  briefcase: Briefcase,
  users: Users,
  school: School,
  party: PartyPopper,
  map: MapPinned,
  landmark: Landmark,
  crown: Crown,
} satisfies Record<ServiceIconName, React.ComponentType<LucideProps>>;

export function ServiceIcon({ name, ...props }: { name: ServiceIconName } & LucideProps) {
  const Icon = map[name];
  return <Icon aria-hidden="true" {...props} />;
}
