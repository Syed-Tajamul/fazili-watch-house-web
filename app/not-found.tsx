import Link from "next/link";

import Button from "@/components/buttons/Button";
import { Container } from "@/components/general/BaseComponents";
import MasterLayout from "@/layouts/MasterLayout";
import { AppRoutes } from "@/routes/routes";

export default function NotFound() {
  return (
    <MasterLayout>
      <Container className="py-20 text-center">
        <h1 className="text-4xl font-bold text-ink">This moment got away.</h1>
        <p className="text-sm text-olive my-4">
          The page or watch you&apos;re looking for isn&apos;t in this
          collection.
        </p>
        <Link href={AppRoutes.Shop}>
          <Button>Find your next watch ↗</Button>
        </Link>
      </Container>
    </MasterLayout>
  );
}
