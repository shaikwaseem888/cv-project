import { createContext, useContext, useEffect, useState } from "react";
import { AVAILABLE_THEMES, type ThemeId } from "@shared/schema";
import { useAuth } from "./useAuth";
import { apiRequest } from "@/lib/queryClient";

interface ThemeContextType {
  currentTheme: ThemeId;
  availableThemes: typeof AVAILABLE_THEMES;
  updateTheme: (themeId: ThemeId) => Promise<void>;
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth();
  const [currentTheme, setCurrentTheme] = useState<ThemeId>("professional");
  const [isLoading, setIsLoading] = useState(false);

  // Load theme from user preferences when authenticated
  useEffect(() => {
    if (isAuthenticated && user && (user as any).theme) {
      const userTheme = (user as any).theme as ThemeId;
      if (AVAILABLE_THEMES[userTheme]) {
        setCurrentTheme(userTheme);
      }
    }
  }, [isAuthenticated, user]);

  // Apply theme to document
  useEffect(() => {
    const theme = AVAILABLE_THEMES[currentTheme];
    const root = document.documentElement;
    
    // Update CSS custom properties
    root.style.setProperty('--primary', theme.primaryColor);
    root.style.setProperty('--background', theme.backgroundColor);
    root.style.setProperty('--card', theme.cardColor);
    
    // Add theme class to body
    document.body.className = document.body.className.replace(/theme-\w+/g, '');
    document.body.classList.add(`theme-${currentTheme}`);
  }, [currentTheme]);

  const updateTheme = async (themeId: ThemeId) => {
    if (!AVAILABLE_THEMES[themeId]) {
      throw new Error(`Invalid theme: ${themeId}`);
    }

    setIsLoading(true);
    try {
      // Update locally first for immediate UI feedback
      setCurrentTheme(themeId);
      
      // Save to database if authenticated
      if (isAuthenticated) {
        const response = await fetch('/api/user/theme', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ theme: themeId }),
        });
        
        if (!response.ok) {
          throw new Error('Failed to update theme');
        }
      } else {
        // Store in localStorage for non-authenticated users
        localStorage.setItem('cv-theme', themeId);
      }
    } catch (error) {
      // Revert on error
      console.error('Failed to update theme:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Load theme from localStorage for non-authenticated users
  useEffect(() => {
    if (!isAuthenticated) {
      const savedTheme = localStorage.getItem('cv-theme') as ThemeId;
      if (savedTheme && AVAILABLE_THEMES[savedTheme]) {
        setCurrentTheme(savedTheme);
      }
    }
  }, [isAuthenticated]);

  return (
    <ThemeContext.Provider 
      value={{
        currentTheme,
        availableThemes: AVAILABLE_THEMES,
        updateTheme,
        isLoading,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}