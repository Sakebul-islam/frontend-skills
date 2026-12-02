import { notFound } from "next/navigation";

// Unknown URLs under this demo render the demo's own not-found page (inside its layout).
const BookkeepingCatchAll = () => {
  notFound();
};

export default BookkeepingCatchAll;
