// import { useEffect, useRef, useState } from "react";

// const App = () => {
//   const targetRef = useRef(null);
//   const [page, setPage] = useState(1);
//   const [limit] = useState(10);
//   const [items, setItems] = useState([]);

//   useEffect(() => {
//     fetchMore();
//   }, []);

//   useEffect(() => {
//     if (page === 1) return;
//     fetchMore();
//   }, [page]);

//   const fetchMore = () => {
//     setItems((prev) => {
//       const newItems = Array.from({ length: limit }, (_, i) => prev.length + i + 1);
//       return [...prev, ...newItems];
//     });
//   };

//   useEffect(() => {
//     const callback = entries => {
//       entries.forEach(entry => {
//         if (entry.isIntersecting) {
//           setPage(p => p + 1);
//         }
//       });
//     };

//     const observer = new IntersectionObserver(callback, {
//       root: null,
//       rootMargin: "0px",
//       threshold: 1.0,
//     });

//     if (targetRef.current) observer.observe(targetRef.current);

//     return () => {
//       if (targetRef.current) observer.unobserve(targetRef.current);
//     };
//   }, []);

//   console.log(`Items: ${items} Page ${page}`);

//   return (
//     <div style={{ padding: 16 }}>
//       {items.map(i => (
//         <div
//           key={i}
//           style={{
//             height: 60,
//             background: "#ddd",
//             marginBottom: 8,
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center"
//           }}
//         >
//           Item {i}
//         </div>
//       ))}

//       <div ref={targetRef} style={{ height: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>
//         Loading...
//       </div>
//     </div>
//   );
// };

// export default App;


// import { useEffect, useRef, useState } from "react";

// const App = () => {
//   const targetRef = useRef(null);
//   const [page, setPage] = useState(1);
//   const [items, setItems] = useState([]);
//   const [hasMore, setHasMore] = useState(true);
//   const [loading, setLoading] = useState(false);

//   async function fetchData(page) {
//     setLoading(true);
//     const res = await fetch(
//       `https://jsonplaceholder.typicode.com/posts?_limit=10&_page=${page}`
//     );
//     const data = await res.json();

//     if (data.length === 0) {
//       setHasMore(false);
//     } else {
//       setItems(prev => [...prev, ...data]);
//     }

//     setLoading(false);
//   }

//   useEffect(() => {
//     fetchData(page);
//   }, [page]);

//   useEffect(() => {
//     if (!hasMore) return; 

//     const observer = new IntersectionObserver(
//       entries => {
//         const entry = entries[0];
//         if (entry.isIntersecting && !loading) {
//           setPage(p => p + 1);
//         }
//       },
//       { threshold: 1 }
//     );

//     if (targetRef.current) observer.observe(targetRef.current);

//     return () => observer.disconnect();
//   }, [loading, hasMore]);

//   return (
//     <div style={{ padding: "16px" }}>
//       {items.map(post => (
//         <div
//           key={post.id}
//           style={{
//             padding: 12,
//             margin: "8px 0",
//             border: "1px solid #ccc",
//             borderRadius: 4
//           }}
//         >
//           <b>{post.title}</b>
//           <p>{post.body}</p>
//         </div>
//       ))}

//       {hasMore && (
//         <div
//           ref={targetRef}
//           style={{ textAlign: "center", padding: "16px 0" }}
//         >
//           {loading ? "Loading..." : "Scroll to load more"}
//         </div>
//       )}

//       {!hasMore && <p style={{ textAlign: "center" }}>No more data.</p>}
//     </div>
//   );
// };

// export default App;

import React, { useEffect, useRef, useState } from "react";
import { useDataStore } from "./zustand/store";

const App = () => {
  const targetRef = useRef(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const { fetchData, data, loading } = useDataStore();

  useEffect(() => {
    const load = async () => {
      const newItems = await fetchData(page);
      if (!newItems || newItems.length === 0) {
        setHasMore(false);
      }
    };
    load();
  }, [page]);

  useEffect(() => {
    if (!hasMore) return;

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry.isIntersecting) {
        setPage((p) => p + 1);
      }
    });

    if (targetRef.current) observer.observe(targetRef.current);

    return () => {
      if (targetRef.current) observer.unobserve(targetRef.current);
    };
  }, [hasMore, loading]);
  
  return (
    <div style={{ padding: "16px" }}>
      {data.map((post) => (
        <div
          key={post.id}
          style={{
            padding: 12,
            margin: "8px 0",
            border: "1px solid #ccc",
            borderRadius: 4,
          }}
        >
          <b>{post.title}</b>
          <p>{post.body}</p>
        </div>
      ))}

      {hasMore && (
        <div ref={targetRef} style={{ textAlign: "center", padding: "16px 0" }}>
          {loading ? "Loading..." : "Scroll to load more"}
        </div>
      )}

      {!hasMore && <p style={{ textAlign: "center" }}>No more data.</p>}
    </div>
  );
};

export default App;
