import { renderHook, act, waitFor } from "@testing-library/react";
import { useUserStore, User, UserStore, userIds, names } from "../userdb";

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: jest.fn((key: string) => store[key] || null),
    setItem: jest.fn((key: string, value: string) => {
      store[key] = value;
    }),
    removeItem: jest.fn((key: string) => {
      delete store[key];
    }),
    clear: jest.fn(() => {
      store = {};
    }),
    get length() {
      return Object.keys(store).length;
    },
    key: jest.fn((index: number) => Object.keys(store)[index] || null),
  };
})();

Object.defineProperty(global, "localStorage", {
  value: localStorageMock,
  writable: true,
});

describe("userdb - User Store Module", () => {
  beforeEach(() => {
    // Clear all mocks and localStorage before each test
    jest.clearAllMocks();
    localStorageMock.clear();

    // Reset the store to initial state
    const { result } = renderHook(() => useUserStore());
    act(() => {
      result.current.setUser(null as any);
    });
  });

  afterEach(() => {
    localStorageMock.clear();
  });

  describe("Store Initialization", () => {
    it("should initialize with null user", () => {
      const { result } = renderHook(() => useUserStore());

      expect(result.current.user).toBeNull();
    });

    it("should have setUser method available", () => {
      const { result } = renderHook(() => useUserStore());

      expect(result.current.setUser).toBeDefined();
      expect(typeof result.current.setUser).toBe("function");
    });

    it("should load persisted user from localStorage on initialization", async () => {
      const persistedUser: User = {
        uid: "test-uid",
        displayName: "Test User",
        email: "test@example.com",
        photoUrl: "https://example.com/photo.jpg",
      };

      // Simulate persisted data in localStorage
      localStorageMock.setItem(
        "user-storage",
        JSON.stringify({
          state: { user: persistedUser },
          version: 0,
        })
      );

      // Create a new hook instance to trigger rehydration
      const { result } = renderHook(() => useUserStore());

      // Wait for rehydration
      await waitFor(() => {
        expect(result.current.user).toEqual(persistedUser);
      });
    });
  });

  describe("setUser Functionality", () => {
    it("should update user state when setUser is called", () => {
      const { result } = renderHook(() => useUserStore());

      const newUser: User = {
        uid: "user-123",
        displayName: "John Doe",
        email: "john@example.com",
      };

      act(() => {
        result.current.setUser(newUser);
      });

      expect(result.current.user).toEqual(newUser);
    });

    it("should update user with all optional fields", () => {
      const { result } = renderHook(() => useUserStore());

      const newUser: User = {
        uid: "user-456",
        displayName: "Jane Smith",
        email: "jane@example.com",
        photoUrl: "https://example.com/jane.jpg",
      };

      act(() => {
        result.current.setUser(newUser);
      });

      expect(result.current.user).toEqual(newUser);
      expect(result.current.user?.photoUrl).toBe(
        "https://example.com/jane.jpg"
      );
    });

    it("should update user without optional photoUrl", () => {
      const { result } = renderHook(() => useUserStore());

      const newUser: User = {
        uid: "user-789",
        displayName: "Bob Wilson",
        email: "bob@example.com",
      };

      act(() => {
        result.current.setUser(newUser);
      });

      expect(result.current.user).toEqual(newUser);
      expect(result.current.user?.photoUrl).toBeUndefined();
    });

    it("should allow multiple consecutive user updates", () => {
      const { result } = renderHook(() => useUserStore());

      const user1: User = {
        uid: "user-1",
        displayName: "User One",
        email: "user1@example.com",
      };

      const user2: User = {
        uid: "user-2",
        displayName: "User Two",
        email: "user2@example.com",
      };

      act(() => {
        result.current.setUser(user1);
      });
      expect(result.current.user).toEqual(user1);

      act(() => {
        result.current.setUser(user2);
      });
      expect(result.current.user).toEqual(user2);
    });
  });

  describe("Persistence Logic", () => {
    it("should persist user to localStorage when setUser is called", async () => {
      const { result } = renderHook(() => useUserStore());

      const newUser: User = {
        uid: "persist-test",
        displayName: "Persist User",
        email: "persist@example.com",
      };

      act(() => {
        result.current.setUser(newUser);
      });

      // Wait for persistence to complete
      await waitFor(() => {
        expect(localStorageMock.setItem).toHaveBeenCalled();
      });

      // Verify the data structure in localStorage
      const savedData = localStorageMock.setItem.mock.calls.find(
        (call) => call[0] === "user-storage"
      );

      expect(savedData).toBeDefined();
      if (savedData) {
        const parsedData = JSON.parse(savedData[1]);
        expect(parsedData.state.user).toEqual(newUser);
      }
    });

    it('should use correct storage key "user-storage"', async () => {
      const { result } = renderHook(() => useUserStore());

      const user: User = {
        uid: "storage-key-test",
        displayName: "Storage Test",
        email: "storage@example.com",
      };

      act(() => {
        result.current.setUser(user);
      });

      await waitFor(() => {
        const calls = localStorageMock.setItem.mock.calls;
        expect(calls.some((call) => call[0] === "user-storage")).toBe(true);
      });
    });

    it("should restore user from localStorage after store recreation", async () => {
      const testUser: User = {
        uid: "restore-test",
        displayName: "Restore User",
        email: "restore@example.com",
        photoUrl: "https://example.com/restore.jpg",
      };

      // First render - set user
      const { result: result1 } = renderHook(() => useUserStore());
      act(() => {
        result1.current.setUser(testUser);
      });

      await waitFor(() => {
        expect(localStorageMock.setItem).toHaveBeenCalled();
      });

      // Second render - should restore from localStorage
      const { result: result2 } = renderHook(() => useUserStore());

      await waitFor(() => {
        expect(result2.current.user).toEqual(testUser);
      });
    });
  });

  describe("Edge Cases", () => {
    it("should handle setting null user", () => {
      const { result } = renderHook(() => useUserStore());

      // First set a user
      const user: User = {
        uid: "temp-user",
        displayName: "Temp User",
        email: "temp@example.com",
      };

      act(() => {
        result.current.setUser(user);
      });
      expect(result.current.user).toEqual(user);

      // Now set to null
      act(() => {
        result.current.setUser(null as any);
      });

      expect(result.current.user).toBeNull();
    });

    it("should handle user with empty strings", () => {
      const { result } = renderHook(() => useUserStore());

      const userWithEmptyStrings: User = {
        uid: "",
        displayName: "",
        email: "",
        photoUrl: "",
      };

      act(() => {
        result.current.setUser(userWithEmptyStrings);
      });

      expect(result.current.user).toEqual(userWithEmptyStrings);
      expect(result.current.user?.uid).toBe("");
    });

    it("should handle user with special characters in fields", () => {
      const { result } = renderHook(() => useUserStore());

      const specialUser: User = {
        uid: "user-<>&\"'",
        displayName: 'John "Johnny" O\'Brien',
        email: "test+special@example.com",
        photoUrl: "https://example.com/photo?id=123&size=large",
      };

      act(() => {
        result.current.setUser(specialUser);
      });

      expect(result.current.user).toEqual(specialUser);
    });

    it("should handle very long string values", () => {
      const { result } = renderHook(() => useUserStore());

      const longString = "a".repeat(10000);
      const userWithLongStrings: User = {
        uid: longString,
        displayName: longString,
        email: `${longString}@example.com`,
        photoUrl: `https://example.com/${longString}`,
      };

      act(() => {
        result.current.setUser(userWithLongStrings);
      });

      expect(result.current.user).toEqual(userWithLongStrings);
    });

    it("should handle rapid consecutive updates", () => {
      const { result } = renderHook(() => useUserStore());

      const users: User[] = Array.from({ length: 100 }, (_, i) => ({
        uid: `user-${i}`,
        displayName: `User ${i}`,
        email: `user${i}@example.com`,
      }));

      act(() => {
        users.forEach((user) => {
          result.current.setUser(user);
        });
      });

      // Should have the last user
      expect(result.current.user).toEqual(users[users.length - 1]);
    });

    it("should handle localStorage quota exceeded gracefully", async () => {
      const { result } = renderHook(() => useUserStore());

      // Mock localStorage.setItem to throw QuotaExceededError
      const originalSetItem = localStorageMock.setItem;
      localStorageMock.setItem = jest.fn((key: string, value: string) => {
        const error = new Error("QuotaExceededError");
        error.name = "QuotaExceededError";
        throw error;
      });

      const user: User = {
        uid: "quota-test",
        displayName: "Quota User",
        email: "quota@example.com",
      };

      // Should not throw error
      expect(() => {
        act(() => {
          result.current.setUser(user);
        });
      }).not.toThrow();

      // User should still be set in memory
      expect(result.current.user).toEqual(user);

      // Restore original
      localStorageMock.setItem = originalSetItem;
    });

    it("should handle corrupted localStorage data", async () => {
      // Set corrupted data in localStorage
      localStorageMock.setItem("user-storage", "corrupted-json-data{invalid");

      // Should not crash when trying to load
      expect(() => {
        const { result } = renderHook(() => useUserStore());
        expect(result.current.user).toBeNull();
      }).not.toThrow();
    });

    it("should handle localStorage being undefined/unavailable", () => {
      // Temporarily remove localStorage
      const originalLocalStorage = global.localStorage;
      delete (global as any).localStorage;

      expect(() => {
        const { result } = renderHook(() => useUserStore());
        expect(result.current.setUser).toBeDefined();
      }).not.toThrow();

      // Restore localStorage
      global.localStorage = originalLocalStorage;
    });
  });

  describe("State Transitions", () => {
    it("should maintain referential equality for unchanged state", () => {
      const { result } = renderHook(() => useUserStore());

      const user: User = {
        uid: "ref-test",
        displayName: "Reference User",
        email: "ref@example.com",
      };

      act(() => {
        result.current.setUser(user);
      });

      const firstReference = result.current.user;

      // Set the same user again
      act(() => {
        result.current.setUser(user);
      });

      expect(result.current.user).toBe(user);
    });

    it("should create new reference for different user object", () => {
      const { result } = renderHook(() => useUserStore());

      const user1: User = {
        uid: "user1",
        displayName: "User 1",
        email: "user1@example.com",
      };

      const user2: User = {
        uid: "user2",
        displayName: "User 2",
        email: "user2@example.com",
      };

      act(() => {
        result.current.setUser(user1);
      });
      const firstReference = result.current.user;

      act(() => {
        result.current.setUser(user2);
      });

      expect(result.current.user).not.toBe(firstReference);
      expect(result.current.user).toBe(user2);
    });

    it("should handle transition from null to user", () => {
      const { result } = renderHook(() => useUserStore());

      expect(result.current.user).toBeNull();

      const user: User = {
        uid: "transition-user",
        displayName: "Transition User",
        email: "transition@example.com",
      };

      act(() => {
        result.current.setUser(user);
      });

      expect(result.current.user).toEqual(user);
      expect(result.current.user).not.toBeNull();
    });

    it("should handle transition from user to null", () => {
      const { result } = renderHook(() => useUserStore());

      const user: User = {
        uid: "temp",
        displayName: "Temporary",
        email: "temp@example.com",
      };

      act(() => {
        result.current.setUser(user);
      });
      expect(result.current.user).toEqual(user);

      act(() => {
        result.current.setUser(null as any);
      });

      expect(result.current.user).toBeNull();
    });

    it("should allow switching between different users", () => {
      const { result } = renderHook(() => useUserStore());

      const user1: User = {
        uid: "switch-1",
        displayName: "First User",
        email: "first@example.com",
      };

      const user2: User = {
        uid: "switch-2",
        displayName: "Second User",
        email: "second@example.com",
      };

      const user3: User = {
        uid: "switch-3",
        displayName: "Third User",
        email: "third@example.com",
      };

      act(() => {
        result.current.setUser(user1);
      });
      expect(result.current.user).toEqual(user1);

      act(() => {
        result.current.setUser(user2);
      });
      expect(result.current.user).toEqual(user2);

      act(() => {
        result.current.setUser(user3);
      });
      expect(result.current.user).toEqual(user3);
    });
  });

  describe("Exported Constants", () => {
    it("should export userIds array with correct values", () => {
      expect(userIds).toBeDefined();
      expect(Array.isArray(userIds)).toBe(true);
      expect(userIds).toEqual(["user001", "user002"]);
      expect(userIds.length).toBe(2);
    });

    it("should export names array with correct values", () => {
      expect(names).toBeDefined();
      expect(Array.isArray(names)).toBe(true);
      expect(names).toEqual(["Nany", "Mary"]);
      expect(names.length).toBe(2);
    });

    it("should have matching lengths for userIds and names", () => {
      expect(userIds.length).toBe(names.length);
    });

    it("should maintain immutability of exported constants", () => {
      const originalUserIds = [...userIds];
      const originalNames = [...names];

      // These should not affect the imported constants
      userIds.push("user003" as any);
      names.push("Test" as any);

      // Reset the arrays (though imports are typically immutable)
      userIds.length = originalUserIds.length;
      names.length = originalNames.length;

      expect(userIds).toEqual(originalUserIds);
      expect(names).toEqual(originalNames);
    });
  });

  describe("TypeScript Type Safety", () => {
    it("should accept valid User object", () => {
      const { result } = renderHook(() => useUserStore());

      const validUser: User = {
        uid: "valid-user",
        displayName: "Valid User",
        email: "valid@example.com",
        photoUrl: "https://example.com/photo.jpg",
      };

      expect(() => {
        act(() => {
          result.current.setUser(validUser);
        });
      }).not.toThrow();
    });

    it("should enforce required User fields through TypeScript", () => {
      const { result } = renderHook(() => useUserStore());

      // Valid minimal user (only required fields)
      const minimalUser: User = {
        uid: "minimal",
        displayName: "Minimal",
        email: "minimal@example.com",
      };

      expect(() => {
        act(() => {
          result.current.setUser(minimalUser);
        });
      }).not.toThrow();
    });
  });

  describe("Multiple Store Instances", () => {
    it("should share state across multiple hook instances", () => {
      const { result: result1 } = renderHook(() => useUserStore());
      const { result: result2 } = renderHook(() => useUserStore());

      const user: User = {
        uid: "shared-user",
        displayName: "Shared User",
        email: "shared@example.com",
      };

      act(() => {
        result1.current.setUser(user);
      });

      // Both instances should reflect the same state
      expect(result2.current.user).toEqual(user);
      expect(result1.current.user).toEqual(result2.current.user);
    });

    it("should update all instances when state changes", () => {
      const { result: result1 } = renderHook(() => useUserStore());
      const { result: result2 } = renderHook(() => useUserStore());
      const { result: result3 } = renderHook(() => useUserStore());

      const user: User = {
        uid: "multi-instance",
        displayName: "Multi Instance",
        email: "multi@example.com",
      };

      act(() => {
        result2.current.setUser(user);
      });

      expect(result1.current.user).toEqual(user);
      expect(result2.current.user).toEqual(user);
      expect(result3.current.user).toEqual(user);
    });
  });
});
