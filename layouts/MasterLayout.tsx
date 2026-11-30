import React, { Suspense } from "react";

import Footer from "@/layouts/fragments/Footer";
import StoreOverlays from "@/layouts/fragments/StoreOverlays";
import Topbar from "@/layouts/fragments/Topbar";
import type { ReactChildren } from "@/types";

const MasterLayout: React.FC<ReactChildren> = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <Topbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <Suspense fallback={null}>
        <StoreOverlays />
      </Suspense>
    </div>
  );
};

export default MasterLayout;
