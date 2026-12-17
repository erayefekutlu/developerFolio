import React, {useEffect, useRef, useState} from "react";

export default function DeferredSection({children, id, minHeight}) {
  const sectionRef = useRef(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setShouldRender(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      {rootMargin: "600px 0px"}
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      style={shouldRender ? undefined : {minHeight}}
    >
      {shouldRender ? children : null}
    </section>
  );
}
