import { LoadingBox } from "@ui/atoms/LoadingBox";
import React, { Suspense } from "react";

type ComponentLazyLoaderProps = {
  path: string;
  props?: any;
};
const ComponentLazyLoader = ({ path, props }: ComponentLazyLoaderProps) => {
  if (!path) return <></>;

  const Component = React.lazy(() => import(`../../${path}`));
  return (
    <Suspense fallback={<LoadingBox />}>
      <Component {...props} />
    </Suspense>
  );
};

export { ComponentLazyLoader };
