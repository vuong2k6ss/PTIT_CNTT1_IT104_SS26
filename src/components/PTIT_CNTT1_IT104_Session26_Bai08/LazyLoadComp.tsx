import { useEffect, useRef, useState } from "react";

function LazyLoadComp() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ minHeight: "200px", marginTop: "50px" }}>
      {visible ? (
        <p>
          {Array(100)
            .fill("Lorem ipsum dolor sit amet, consectetur adipiscing elit. ")
            .join("")}
        </p>
      ) : (
        <div className="spinner"></div>
      )}
    </div>
  );
}

export default LazyLoadComp;