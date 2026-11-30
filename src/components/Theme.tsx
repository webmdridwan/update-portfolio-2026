"use client";

import { ThemeProvider } from "next-themes";
import React from "react";

export default function Theme({children}: {children: React.ReactNode}) {
  return (
    <div>
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem
  
      >

      {children}


      </ThemeProvider>
    </div>
  );
}
