import axios from "axios";
import { create } from "zustand";

export const useDataStore = create((set, get) => ({
  loading: false,
  data: [],

  fetchData: async (page = 1) => {
    set({ loading: true });
    try {
        const res = await axios.get(`https://jsonplaceholder.typicode.com/posts?_limit=10&_page=${page}`);
        let newData;

        if (page === 1) {
            newData = res.data;  
        } else {
            newData = [...get().data, ...res.data];  
        }

        set({ data: newData, loading: false });
        return res.data;
    } catch (error) {
        set({ loading: false });
        console.log("Fetch error:", error);
    }
  }
}));