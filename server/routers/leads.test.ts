import { describe, expect, it, vi } from "vitest";
import { leadsRouter } from "./leads";
import { createLead, createQuote } from "../db";

// Mock the database functions
vi.mock("../db", () => ({
  createLead: vi.fn(),
  createQuote: vi.fn(),
  getAllLeads: vi.fn(),
}));

describe("leadsRouter", () => {
  describe("create", () => {
    it("should create a new lead with valid input", async () => {
      const mockLead = {
        id: 1,
        clientType: "owner" as const,
        name: "John Doe",
        email: "john@example.com",
        phone: "+56912345678",
        address: "123 Main St",
        preferredDate: new Date(),
        preferredTime: "10:00",
        notes: "Test note",
        status: "new" as const,
        source: "landing_page",
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      vi.mocked(createLead).mockResolvedValue(mockLead);

      const caller = leadsRouter.createCaller({} as any);
      const result = await caller.create({
        clientType: "owner",
        name: "John Doe",
        email: "john@example.com",
        phone: "+56912345678",
        address: "123 Main St",
      });

      expect(result.success).toBe(true);
      expect(result.lead).toEqual(mockLead);
      expect(createLead).toHaveBeenCalled();
    });

    it("should reject invalid email", async () => {
      const caller = leadsRouter.createCaller({} as any);

      await expect(
        caller.create({
          clientType: "owner",
          name: "John Doe",
          email: "invalid-email",
          phone: "+56912345678",
          address: "123 Main St",
        })
      ).rejects.toThrow();
    });
  });

  describe("createQuote", () => {
    it("should create a quote with valid input", async () => {
      const mockQuote = {
        id: 1,
        leadId: 1,
        departmentType: "2bed" as const,
        serviceType: "deep" as const,
        includePhotos: 1,
        includeStaging: 0,
        basePrice: 65000,
        totalPrice: 97500,
        currency: "CLP",
        expiresAt: new Date(),
        createdAt: new Date(),
      };

      vi.mocked(createQuote).mockResolvedValue(mockQuote);

      const caller = leadsRouter.createCaller({} as any);
      const result = await caller.createQuote({
        leadId: 1,
        departmentType: "2bed",
        serviceType: "deep",
        includePhotos: true,
        includeStaging: false,
        basePrice: 65000,
        totalPrice: 97500,
      });

      expect(result.success).toBe(true);
      expect(result.quote).toEqual(mockQuote);
      expect(createQuote).toHaveBeenCalled();
    });

    it("should convert boolean to number (0/1)", async () => {
      vi.mocked(createQuote).mockClear();
      const mockQuote = {
        id: 1,
        leadId: 1,
        departmentType: "2bed" as const,
        serviceType: "deep" as const,
        includePhotos: 1,
        includeStaging: 1,
        basePrice: 65000,
        totalPrice: 117500,
        currency: "CLP",
        expiresAt: new Date(),
        createdAt: new Date(),
      };

      vi.mocked(createQuote).mockResolvedValue(mockQuote);

      const caller = leadsRouter.createCaller({} as any);
      await caller.createQuote({
        leadId: 1,
        departmentType: "2bed",
        serviceType: "deep",
        includePhotos: true,
        includeStaging: true,
        basePrice: 65000,
        totalPrice: 117500,
      });

      const callArgs = vi.mocked(createQuote).mock.calls[0][0];
      expect(callArgs.includePhotos).toBe(1);
      expect(callArgs.includeStaging).toBe(1);
      expect(callArgs.currency).toBe("CLP");
    });

    it("should convert false to 0", async () => {
      vi.mocked(createQuote).mockClear();
      const mockQuote = {
        id: 1,
        leadId: 1,
        departmentType: "studio" as const,
        serviceType: "standard" as const,
        includePhotos: 0,
        includeStaging: 0,
        basePrice: 45000,
        totalPrice: 45000,
        currency: "CLP",
        expiresAt: new Date(),
        createdAt: new Date(),
      };

      vi.mocked(createQuote).mockResolvedValue(mockQuote);

      const caller = leadsRouter.createCaller({} as any);
      await caller.createQuote({
        leadId: 1,
        departmentType: "studio",
        serviceType: "standard",
        includePhotos: false,
        includeStaging: false,
        basePrice: 45000,
        totalPrice: 45000,
      });

      const callArgs = vi.mocked(createQuote).mock.calls[0][0];
      expect(callArgs.includePhotos).toBe(0);
      expect(callArgs.includeStaging).toBe(0);
    });
  });
});
