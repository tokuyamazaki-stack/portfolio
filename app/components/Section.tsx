import { ReactNode } from "react";

type Props = {
  id: string;
  children: ReactNode;
};

export default function Section({ id, children }: Props) {
  return (
    <section
      id={id}
      className="px-6 sm:px-10 lg:px-20 max-w-6xl mx-auto w-full py-32 sm:py-40 lg:py-48 scroll-mt-20"
    >
      {children}
    </section>
  );
}
