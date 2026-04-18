import { createContext, useReducer, useEffect } from "react";

export const EventContext = createContext();

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_EVENTS":
      return action.payload;

    default:
      return state;
  }
};

export function EventProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, []);

  // ✅ FETCH API HERE
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then(res => res.json())
      .then(data => {
        const formatted = data.map(item => ({
          id: item.id,
          title: item.title,
          body: item.body,
          tag: ["School", "Tech", "Sports", "Culture", "Career"][item.id % 5]
        }));

        dispatch({ type: "SET_EVENTS", payload: formatted });
      });
  }, []);

  return (
    <EventContext.Provider value={{ state }}>
      {children}
    </EventContext.Provider>
  );
}