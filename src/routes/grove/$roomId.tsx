import { createFileRoute } from "@tanstack/react-router";
import { GroveRoom } from "@/components/grove-room";

export const Route = createFileRoute("/grove/$roomId")({
  head: () => ({ meta: [{ title: "Chamber — The Grove" }] }),
  component: RoomPage,
});

function RoomPage() {
  const { roomId } = Route.useParams();
  return <GroveRoom roomId={roomId} />;
}
