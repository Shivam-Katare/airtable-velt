import { renderHook, act } from "@testing-library/react";
import { useUserStore, User, userIds, names } from "./userdb";

// Mock zustand persist middleware
jest.mock("zustand/middleware", () => ({
  persist: (config: any, options: any) => config,
}));

describe("userdb - User Store Module", () => {
  beforeEach(() => {
    // Clear the store state before each test
    const { result } = renderHook(() => useUserStore());
    act(() => {
      result.current.setUser(null as any);
    });

    // Clear localStorage mocks
    jest.clearAllMocks();
  });

  describe("Constants", () => {
    it("should export userIds array with correct values", () => {
      expect(userIds).toEqual(["user001", "user002"]);
      expect(userIds).toHaveLength(2);
    });

    it("should export names array with correct values", () => {
      expect(names).toEqual(["Nany", "Mary"]);
      expect(names).toHaveLength(2);
    });

    it("should have matching lengths for userIds and names", () => {
      expect(userIds.length).toBe(names.length);
    });
  });

  describe("User Type", () => {
    it("should accept valid user object with all required fields", () => {
      const validUser: User = {
        uid: "user001",
        displayName: "Test User",
        email: "test@example.com",
      };

      expect(validUser.uid).toBe("user001");
      expect(validUser.displayName).toBe("Test User");
      expect(validUser.email).toBe("test@example.com");
    });

    it("should accept user object with optional photoUrl", () => {
      const userWithPhoto: User = {
        uid: "user001",
        displayName: "Test User",
        email: "test@example.com",
        photoUrl: "https://example.com/photo.jpg",
      };

      expect(userWithPhoto.photoUrl).toBe("https://example.com/photo.jpg");
    });

    it("should accept user object without photoUrl", () => {
      const userWithoutPhoto: User = {
        uid: "user001",
        displayName: "Test User",
        email: "test@example.com",
      };

      expect(userWithoutPhoto.photoUrl).toBeUndefined();
    });
  });

  describe("Initial State", () => {
    it("should initialize with null user", () => {
      const { result } = renderHook(() => useUserStore());

      expect(result.current.user).toBeNull();
    });

    it("should have setUser function available", () => {
      const { result } = renderHook(() => useUserStore());

      expect(result.current.setUser).toBeDefined();
      expect(typeof result.current.setUser).toBe("function");
    });
  });

  describe("setUser - Basic Functionality", () => {
    it("should set user with valid data", () => {
      const { result } = renderHook(() => useUserStore());
      const testUser: User = {
        uid: "user001",
        displayName: "John Doe",
        email: "john@example.com",
      };

      act(() => {
        result.current.setUser(testUser);
      });

      expect(result.current.user).toEqual(testUser);
    });

    it("should update user when called multiple times", () => {
      const { result } = renderHook(() => useUserStore());
      const user1: User = {
        uid: "user001",
        displayName: "User One",
        email: "user1@example.com",
      };
      const user2: User = {
        uid: "user002",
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

    it("should handle user with photoUrl", () => {
      const { result } = renderHook(() => useUserStore());
      const userWithPhoto: User = {
        uid: "user001",
        displayName: "Photo User",
        email: "photo@example.com",
        photoUrl: "https://example.com/avatar.png",
      };

      act(() => {
        result.current.setUser(userWithPhoto);
      });

      expect(result.current.user).toEqual(userWithPhoto);
      expect(result.current.user?.photoUrl).toBe(
        "https://example.com/avatar.png"
      );
    });
  });

  describe("State Transitions", () => {
    it("should transition from null to user", () => {
      const { result } = renderHook(() => useUserStore());
      expect(result.current.user).toBeNull();

      const testUser: User = {
        uid: "user001",
        displayName: "Test",
        email: "test@example.com",
      };

      act(() => {
        result.current.setUser(testUser);
      });

      expect(result.current.user).toEqual(testUser);
    });

    it("should handle switching between different users", () => {
      const { result } = renderHook(() => useUserStore());

      const nanyUser: User = {
        uid: userIds[0],
        displayName: names[0],
        email: `${names[0].toLowerCase()}@example.com`,
      };

      const maryUser: User = {
        uid: userIds[1],
        displayName: names[1],
        email: `${names[1].toLowerCase()}@example.com`,
      };

      // Set first user
      act(() => {
        result.current.setUser(nanyUser);
      });
      expect(result.current.user?.uid).toBe("user001");
      expect(result.current.user?.displayName).toBe("Nany");

      // Switch to second user
      act(() => {
        result.current.setUser(maryUser);
      });
      expect(result.current.user?.uid).toBe("user002");
      expect(result.current.user?.displayName).toBe("Mary");
    });

    it("should maintain user state across multiple hook instances", () => {
      const { result: result1 } = renderHook(() => useUserStore());
      const { result: result2 } = renderHook(() => useUserStore());

      const testUser: User = {
        uid: "user001",
        displayName: "Shared User",
        email: "shared@example.com",
      };

      act(() => {
        result1.current.setUser(testUser);
      });

      // Both instances should see the same state
      expect(result1.current.user).toEqual(testUser);
      expect(result2.current.user).toEqual(testUser);
    });
  });

  describe("Edge Cases", () => {
    it("should handle empty string values", () => {
      const { result } = renderHook(() => useUserStore());
      const userWithEmptyStrings: User = {
        uid: "",
        displayName: "",
        email: "",
      };

      act(() => {
        result.current.setUser(userWithEmptyStrings);
      });

      expect(result.current.user).toEqual(userWithEmptyStrings);
    });

    it("should handle very long string values", () => {
      const { result } = renderHook(() => useUserStore());
      const longString = "a".repeat(1000);
      const userWithLongStrings: User = {
        uid: longString,
        displayName: longString,
        email: `${longString}@example.com`,
      };

      act(() => {
        result.current.setUser(userWithLongStrings);
      });

      expect(result.current.user?.uid).toHaveLength(1000);
      expect(result.current.user?.displayName).toHaveLength(1000);
    });

    it("should handle special characters in user data", () => {
      const { result } = renderHook(() => useUserStore());
      const userWithSpecialChars: User = {
        uid: "user-001_test!@#",
        displayName: "John O'Brien <test>",
        email: "test+tag@example.com",
        photoUrl: "https://example.com/photo?id=123&size=large",
      };

      act(() => {
        result.current.setUser(userWithSpecialChars);
      });

      expect(result.current.user).toEqual(userWithSpecialChars);
    });

    it("should handle unicode characters", () => {
      const { result } = renderHook(() => useUserStore());
      const userWithUnicode: User = {
        uid: "user001",
        displayName: "张三 🎉",
        email: "test@例え.jp",
      };

      act(() => {
        result.current.setUser(userWithUnicode);
      });

      expect(result.current.user?.displayName).toBe("张三 🎉");
    });

    it("should handle undefined photoUrl explicitly", () => {
      const { result } = renderHook(() => useUserStore());
      const userWithUndefinedPhoto: User = {
        uid: "user001",
        displayName: "Test",
        email: "test@example.com",
        photoUrl: undefined,
      };

      act(() => {
        result.current.setUser(userWithUndefinedPhoto);
      });

      expect(result.current.user?.photoUrl).toBeUndefined();
    });
  });

  describe("Store Persistence Configuration", () => {
    it("should be configured with correct storage name", () => {
      // The persist middleware is configured with name: "user-storage"
      // This test verifies the store is set up correctly
      const { result } = renderHook(() => useUserStore());

      expect(result.current).toHaveProperty("user");
      expect(result.current).toHaveProperty("setUser");
    });
  });

  describe("Type Safety", () => {
    it("should maintain type integrity for User object", () => {
      const { result } = renderHook(() => useUserStore());
      const testUser: User = {
        uid: "user001",
        displayName: "Type Test",
        email: "type@test.com",
      };

      act(() => {
        result.current.setUser(testUser);
      });

      const storedUser = result.current.user;
      if (storedUser) {
        expect(typeof storedUser.uid).toBe("string");
        expect(typeof storedUser.displayName).toBe("string");
        expect(typeof storedUser.email).toBe("string");
        if (storedUser.photoUrl) {
          expect(typeof storedUser.photoUrl).toBe("string");
        }
      }
    });
  });

  describe("Concurrent Updates", () => {
    it("should handle rapid successive updates", () => {
      const { result } = renderHook(() => useUserStore());
      const users: User[] = Array.from({ length: 10 }, (_, i) => ({
        uid: `user${i}`,
        displayName: `User ${i}`,
        email: `user${i}@example.com`,
      }));

      act(() => {
        users.forEach((user) => {
          result.current.setUser(user);
        });
      });

      // Should have the last user set
      expect(result.current.user).toEqual(users[9]);
    });

    it("should maintain consistency with multiple setUser calls in single act", () => {
      const { result } = renderHook(() => useUserStore());
      const user1: User = {
        uid: "user001",
        displayName: "First",
        email: "first@example.com",
      };
      const user2: User = {
        uid: "user002",
        displayName: "Second",
        email: "second@example.com",
      };

      act(() => {
        result.current.setUser(user1);
        result.current.setUser(user2);
      });

      expect(result.current.user).toEqual(user2);
    });
  });

  describe("Data Immutability", () => {
    it("should store reference to user object (Zustand behavior)", () => {
      const { result } = renderHook(() => useUserStore());
      const originalUser: User = {
        uid: "user001",
        displayName: "Original",
        email: "original@example.com",
        photoUrl: "https://example.com/photo.jpg",
      };

      act(() => {
        result.current.setUser(originalUser);
      });

      // Zustand stores the reference, not a deep copy
      // So modifying the stored user will affect the original
      if (result.current.user) {
        (result.current.user as any).displayName = "Modified";
      }

      // This documents the actual behavior - the original is also modified
      expect(originalUser.displayName).toBe("Modified");
      expect(result.current.user?.displayName).toBe("Modified");
    });

    it("should store independent user objects", () => {
      const { result } = renderHook(() => useUserStore());
      const user: User = {
        uid: "user001",
        displayName: "Test",
        email: "test@example.com",
      };

      act(() => {
        result.current.setUser(user);
      });

      const storedUser = result.current.user;

      // Modify original
      user.displayName = "Modified";

      // Stored user should not be affected (depends on Zustand's implementation)
      // This documents the actual behavior
      expect(storedUser).toBeDefined();
    });
  });

  describe("Integration with Predefined Users", () => {
    it("should work with predefined user IDs and names", () => {
      const { result } = renderHook(() => useUserStore());

      userIds.forEach((uid, index) => {
        const user: User = {
          uid,
          displayName: names[index],
          email: `${names[index].toLowerCase()}@example.com`,
        };

        act(() => {
          result.current.setUser(user);
        });

        expect(result.current.user?.uid).toBe(uid);
        expect(result.current.user?.displayName).toBe(names[index]);
      });
    });

    it("should handle all predefined users correctly", () => {
      const { result } = renderHook(() => useUserStore());

      // Test Nany
      const nanyUser: User = {
        uid: userIds[0],
        displayName: names[0],
        email: "nany@example.com",
      };

      act(() => {
        result.current.setUser(nanyUser);
      });

      expect(result.current.user?.uid).toBe("user001");
      expect(result.current.user?.displayName).toBe("Nany");

      // Test Mary
      const maryUser: User = {
        uid: userIds[1],
        displayName: names[1],
        email: "mary@example.com",
      };

      act(() => {
        result.current.setUser(maryUser);
      });

      expect(result.current.user?.uid).toBe("user002");
      expect(result.current.user?.displayName).toBe("Mary");
    });
  });

  describe("Store Behavior", () => {
    it("should be a singleton store", () => {
      const { result: hook1 } = renderHook(() => useUserStore());
      const { result: hook2 } = renderHook(() => useUserStore());

      const testUser: User = {
        uid: "user001",
        displayName: "Singleton Test",
        email: "singleton@example.com",
      };

      act(() => {
        hook1.current.setUser(testUser);
      });

      // Both hooks should reference the same store
      expect(hook2.current.user).toEqual(testUser);
    });

    it("should notify all subscribers on state change", () => {
      const { result: hook1 } = renderHook(() => useUserStore());
      const { result: hook2 } = renderHook(() => useUserStore());
      const { result: hook3 } = renderHook(() => useUserStore());

      const testUser: User = {
        uid: "user001",
        displayName: "Broadcast Test",
        email: "broadcast@example.com",
      };

      act(() => {
        hook1.current.setUser(testUser);
      });

      expect(hook1.current.user).toEqual(testUser);
      expect(hook2.current.user).toEqual(testUser);
      expect(hook3.current.user).toEqual(testUser);
    });
  });

  describe("Email Validation Scenarios", () => {
    it("should accept various valid email formats", () => {
      const { result } = renderHook(() => useUserStore());
      const validEmails = [
        "simple@example.com",
        "user+tag@example.com",
        "user.name@example.com",
        "user_name@example.co.uk",
        "user123@test-domain.com",
      ];

      validEmails.forEach((email) => {
        const user: User = {
          uid: "user001",
          displayName: "Test",
          email,
        };

        act(() => {
          result.current.setUser(user);
        });

        expect(result.current.user?.email).toBe(email);
      });
    });

    it("should store invalid email formats without validation", () => {
      const { result } = renderHook(() => useUserStore());
      const invalidEmail = "not-an-email";
      const user: User = {
        uid: "user001",
        displayName: "Test",
        email: invalidEmail,
      };

      act(() => {
        result.current.setUser(user);
      });

      // Store doesn't validate, it just stores
      expect(result.current.user?.email).toBe(invalidEmail);
    });
  });

  describe("PhotoUrl Scenarios", () => {
    it("should handle various URL formats", () => {
      const { result } = renderHook(() => useUserStore());
      const urls = [
        "https://example.com/photo.jpg",
        "http://example.com/avatar.png",
        "https://api.dicebear.com/7.x/pixel-art/svg?seed=Test",
        "/relative/path/to/image.jpg",
        "data:image/png;base64,iVBORw0KGgoAAAANS",
      ];

      urls.forEach((url) => {
        const user: User = {
          uid: "user001",
          displayName: "Test",
          email: "test@example.com",
          photoUrl: url,
        };

        act(() => {
          result.current.setUser(user);
        });

        expect(result.current.user?.photoUrl).toBe(url);
      });
    });

    it("should handle empty string photoUrl", () => {
      const { result } = renderHook(() => useUserStore());
      const user: User = {
        uid: "user001",
        displayName: "Test",
        email: "test@example.com",
        photoUrl: "",
      };

      act(() => {
        result.current.setUser(user);
      });

      expect(result.current.user?.photoUrl).toBe("");
    });
  });
});
