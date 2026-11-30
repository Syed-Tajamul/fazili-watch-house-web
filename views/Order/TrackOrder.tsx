"use client";

import React from "react";
import Button from "@/components/buttons/Button";
import { Container, Div, Eyebrow } from "@/components/general/BaseComponents";
import Input from "@/components/Inputs/Input";

export const TrackOrder: React.FC = () => {
  const [queryId, setQueryId] = React.useState("");

  return (
    <Container className="py-14">
      <Div className="max-w-[640px] mx-auto">
        <Eyebrow>ORDER TRACKING</Eyebrow>
        <h1 className="text-4xl font-bold text-ink mb-3">Track your order.</h1>
        <p className="text-xs text-olive mb-6">
          Live order tracking will be available here soon.
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex gap-3 items-start mb-6"
        >
          <Input
            value={queryId}
            onChange={(e) => setQueryId(e.target.value)}
            placeholder="Enter order ID"
            className="mb-0"
          />
          <Button type="submit" className="h-[42px]">
            Track
          </Button>
        </form>
      </Div>
    </Container>
  );
};

export default TrackOrder;
