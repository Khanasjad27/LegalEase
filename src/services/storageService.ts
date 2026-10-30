export interface StoredChatMessage {
  id: string;
  userId?: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface SavedAnalysis {
  id: string;
  title: string;
  type: "search" | "scan" | "document";
  data: any;
  createdAt: string;
}

const CHAT_STORAGE_KEY = "legalease_chat_messages";
const ANALYSES_STORAGE_KEY = "legalease_saved_analyses";
const BOOKMARKS_STORAGE_KEY = "legalease_bookmarked_templates";

export const storageService = {
  getChatMessages(userId?: string): StoredChatMessage[] {
    try {
      const data = localStorage.getItem(CHAT_STORAGE_KEY);
      if (!data) return [];
      const messages: StoredChatMessage[] = JSON.parse(data);
      if (userId) {
        return messages.filter((m) => !m.userId || m.userId === userId);
      }
      return messages;
    } catch {
      return [];
    }
  },

  saveChatMessage(message: Omit<StoredChatMessage, "id" | "timestamp">, userId?: string): StoredChatMessage {
    const messages = this.getChatMessages();
    const newMsg: StoredChatMessage = {
      id: "msg_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      userId,
      role: message.role,
      content: message.content,
      timestamp: new Date().toISOString(),
    };
    messages.push(newMsg);
    // Keep last 100 messages
    const trimmed = messages.slice(-100);
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(trimmed));
    return newMsg;
  },

  clearChatMessages(userId?: string) {
    if (userId) {
      const messages = this.getChatMessages().filter((m) => m.userId && m.userId !== userId);
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
    } else {
      localStorage.removeItem(CHAT_STORAGE_KEY);
    }
  },

  getSavedAnalyses(): SavedAnalysis[] {
    try {
      const data = localStorage.getItem(ANALYSES_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveAnalysis(title: string, type: "search" | "scan" | "document", data: any): SavedAnalysis {
    const analyses = this.getSavedAnalyses();
    const newAnalysis: SavedAnalysis = {
      id: "analysis_" + Date.now(),
      title,
      type,
      data,
      createdAt: new Date().toISOString(),
    };
    analyses.unshift(newAnalysis);
    localStorage.setItem(ANALYSES_STORAGE_KEY, JSON.stringify(analyses.slice(0, 30)));
    return newAnalysis;
  },

  deleteAnalysis(id: string) {
    const analyses = this.getSavedAnalyses().filter((a) => a.id !== id);
    localStorage.setItem(ANALYSES_STORAGE_KEY, JSON.stringify(analyses));
  },

  getBookmarks(): string[] {
    try {
      const data = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  toggleBookmark(templateTitle: string): boolean {
    const bookmarks = this.getBookmarks();
    const index = bookmarks.indexOf(templateTitle);
    let isBookmarked = false;
    if (index > -1) {
      bookmarks.splice(index, 1);
      isBookmarked = false;
    } else {
      bookmarks.push(templateTitle);
      isBookmarked = true;
    }
    localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarks));
    return isBookmarked;
  },

  exportAllUserData(): string {
    const data = {
      exportedAt: new Date().toISOString(),
      chatMessages: this.getChatMessages(),
      savedAnalyses: this.getSavedAnalyses(),
      bookmarks: this.getBookmarks(),
    };
    return JSON.stringify(data, null, 2);
  },
};
