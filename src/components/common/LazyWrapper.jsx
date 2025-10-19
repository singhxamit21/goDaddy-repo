import React, { Suspense } from "react";
import Loading from "./Loading";


export default function LazyWrapper({ children }) {
  return <Suspense fallback={<Loading />}>{children}</Suspense>;
}
