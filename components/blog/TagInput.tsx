"use client";

import { useState, useCallback, KeyboardEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface TagInputProps {
  availableTags: string[];
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
  placeholder?: string;
}

export default function TagInput({
  availableTags,
  selectedTags,
  onTagsChange,
  placeholder = "Type to filter topics...",
}: TagInputProps) {
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const addTag = useCallback(
    (tag: string) => {
      const trimmed = tag.trim();
      if (trimmed && !selectedTags.includes(trimmed)) {
        onTagsChange([...selectedTags, trimmed]);
      }
      setInputValue("");
      setSuggestions([]);
      setShowSuggestions(false);
    },
    [selectedTags, onTagsChange]
  );

  const removeTag = useCallback(
    (tag: string) => {
      onTagsChange(selectedTags.filter((t) => t !== tag));
    },
    [selectedTags, onTagsChange]
  );

  const handleInputChange = (value: string) => {
    setInputValue(value);
    if (value.trim()) {
      const filtered = availableTags.filter(
        (t) =>
          t.toLowerCase().includes(value.toLowerCase()) &&
          !selectedTags.includes(t)
      );
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      if (inputValue.trim()) {
        addTag(inputValue.trim());
      } else if (suggestions.length > 0) {
        addTag(suggestions[0]);
      }
    } else if (e.key === "Backspace" && !inputValue && selectedTags.length) {
      removeTag(selectedTags[selectedTags.length - 1]);
    }
  };

  return (
    <div className="relative w-full">
      <div className="flex flex-wrap gap-2 p-3 bg-muted/50 rounded-lg border border-input focus-within:ring-2 focus-within:ring-ring">
        <AnimatePresence>
          {selectedTags.map((tag) => (
            <motion.div
              key={tag}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
            >
              <Badge
                variant="secondary"
                className="gap-1 pr-1 cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
                onClick={() => removeTag(tag)}
              >
                {tag} ×
              </Badge>
            </motion.div>
          ))}
        </AnimatePresence>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => inputValue && setShowSuggestions(suggestions.length > 0)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          placeholder={selectedTags.length === 0 ? placeholder : ""}
          className="flex-1 min-w-[120px] bg-transparent outline-none text-base"
        />
      </div>
      {showSuggestions && suggestions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 mt-2 bg-background shadow-lg rounded-lg border overflow-hidden z-10"
        >
          <ul className="py-2 max-h-48 overflow-y-auto">
            {suggestions.map((tag) => (
              <li key={tag}>
                <button
                  type="button"
                  className="w-full px-4 py-2 text-left hover:bg-accent"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    addTag(tag);
                  }}
                >
                  {tag}
                </button>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
}
