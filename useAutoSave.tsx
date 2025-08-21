import { useEffect, useCallback, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';

interface AutoSaveOptions {
  key: string;
  data: any;
  delay?: number;
  onSave?: () => void;
  enabled?: boolean;
}

export function useAutoSave({ 
  key, 
  data, 
  delay = 1000, 
  onSave,
  enabled = true 
}: AutoSaveOptions) {
  const { toast } = useToast();
  const timeoutRef = useRef<NodeJS.Timeout>();
  const lastSavedRef = useRef<string>('');

  const save = useCallback(() => {
    if (!enabled) return;
    
    const serialized = JSON.stringify(data);
    
    // Only save if data has changed
    if (serialized !== lastSavedRef.current) {
      try {
        localStorage.setItem(key, serialized);
        lastSavedRef.current = serialized;
        
        if (onSave) {
          onSave();
        }
        
        // Show subtle save indicator
        const saveIndicator = document.getElementById('save-indicator');
        if (saveIndicator) {
          saveIndicator.classList.add('opacity-100');
          setTimeout(() => {
            saveIndicator.classList.remove('opacity-100');
          }, 1000);
        }
      } catch (error) {
        console.error('Auto-save failed:', error);
        toast({
          title: "Auto-save failed",
          description: "Your progress may not be saved",
          variant: "destructive",
        });
      }
    }
  }, [data, key, enabled, onSave, toast]);

  // Load saved data on mount
  const load = useCallback(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.error('Failed to load saved data:', error);
    }
    return null;
  }, [key]);

  // Clear saved data
  const clear = useCallback(() => {
    localStorage.removeItem(key);
    lastSavedRef.current = '';
  }, [key]);

  // Auto-save on data change with debounce
  useEffect(() => {
    if (!enabled) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(save, delay);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [data, delay, save, enabled]);

  // Save on page unload
  useEffect(() => {
    if (!enabled) return;

    const handleUnload = () => {
      save();
    };

    window.addEventListener('beforeunload', handleUnload);
    return () => {
      window.removeEventListener('beforeunload', handleUnload);
    };
  }, [save, enabled]);

  return { save, load, clear };
}

// Save indicator component to show when auto-saving
export function SaveIndicator() {
  return (
    <div 
      id="save-indicator"
      className="fixed top-20 right-4 z-50 opacity-0 transition-opacity duration-300 pointer-events-none"
    >
      <div className="bg-green-500/90 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2">
        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24">
          <circle 
            className="opacity-25" 
            cx="12" 
            cy="12" 
            r="10" 
            stroke="currentColor" 
            strokeWidth="4"
            fill="none"
          />
          <path 
            className="opacity-75" 
            fill="currentColor" 
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        Saving...
      </div>
    </div>
  );
}