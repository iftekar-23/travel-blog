import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";

export const runtime = "nodejs";

export default async function Page({ params }) {
  const id = params?.id;

  if (!id) {
    return <h2>No ID provided</h2>;
  }

  if (!ObjectId.isValid(id)) {
    return <h2>Invalid ID</h2>;
  }

  const client = await clientPromise;
  const db = client.db("travelDB");

  const destination = await db
    .collection("destinations")
    .findOne({ _id: new ObjectId(id) });

  if (!destination) {
    return <h2>Not found</h2>;
  }

  return (
    <div>
      <h1>{destination.title}</h1>
      <img src={destination.image} />
      <p>{destination.description}</p>
      <div>৳ {destination.price}</div>
    </div>
  );
}
