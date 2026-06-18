import { Suspense } from "react";
import SingleRestaurant from "./single-restaurant";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SingleRestaurant />
    </Suspense>
  );
}