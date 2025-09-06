// src/context/AppDataContext.tsx
import React, { createContext, useContext } from "react";

type BlogItem = {
  title: string;
  description: string;
  author: string;
  date: string;
  img: string;
  author_dp: string;
};

type ServiceItem = {
  title: string;
  description: string;
};

type AppDataContextType = {
  blogData: BlogItem[];
  serviceData: ServiceItem[];
};

const AppDataContext = createContext<AppDataContextType | undefined>(undefined);

export const AppDataProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const blogData: BlogItem[] = [
    {
      title: "20 Best Reddit Personal Finance Tips",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor",
      author: "Kate Care",
      date: "December 2021",
      img: "./glass.jpg",
      author_dp: "./author.jpg",
    },
    {
      title: "20 Best Reddit Personal Finance Tips",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor",
      author: "Kate Care",
      date: "December 2021",
      img: "./glass.jpg",
      author_dp: "./author.jpg",
    },
    {
      title: "20 Best Reddit Personal Finance Tips",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor",
      author: "Kate Care",
      date: "December 2021",
      img: "./glass.jpg",
      author_dp: "./author.jpg",
    },
  ];

  const serviceData: ServiceItem[] = [
    {
      title: "Receive Money",
      description:
        "Thru Multi Currency Bank Account. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor ",
    },
    {
      title: "Earn Money",
      description:
        "Thru Multi Currency Bank Account. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor ",
    },
    {
      title: "Save & Manage Money",
      description:
        "Thru Multi Currency Bank Account. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor ",
    },
  ];

  return (
    <AppDataContext.Provider value={{ blogData, serviceData }}>
      {children}
    </AppDataContext.Provider>
  );
};

// Custom hook for easier usage
export const useAppData = () => {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error("useAppData must be used within an AppDataProvider");
  }
  return context;
};
