/**
 * Custom function builders for BookGenius.
 *
 * Use these instead of importing directly from _generated/server:
 * - bookMutation: For mutations that modify book data (auto-enforces auth)
 * - publicQuery: For queries that don't require auth
 * - publicMutation: For mutations that don't require auth (use sparingly)
 * - internalMutation/Action/Query: For internal functions (unchanged)
 */
import { v } from "convex/values";
import {
  query as baseQuery,
  mutation as baseMutation,
  action as baseAction,
  internalMutation as baseInternalMutation,
  internalAction as baseInternalAction,
  internalQuery as baseInternalQuery,
} from "./_generated/server";
import type { Doc, Id, DataModel } from "./_generated/dataModel";
import type { Query, NamedTableInfo } from "convex/server";
import { customMutation, customAction, customQuery } from "convex-helpers/server/customFunctions";
import { requireIdentity, requireAdmin, principalId, isAdmin } from "./authz";

// ============================================================================
// Testable helper functions (extracted for unit testing)
// ============================================================================

// ============================================================================
// Public functions (no auth required)
// ============================================================================

/**
 * Public query - no authentication required.
 * Use for reading published book content, assets, etc.
 */
export const publicQuery = baseQuery;

/**
 * Public mutation - no authentication required.
 * Use sparingly - only for truly public operations.
 */
export const publicMutation = baseMutation;

// ============================================================================
// Internal functions (re-exported unchanged)
// ============================================================================

export const internalMutation = baseInternalMutation;
export const internalAction = baseInternalAction;
export const internalQuery = baseInternalQuery;

// ============================================================================
// Authed functions (require login)
// ============================================================================

/**
 * Authed mutation - requires user to be logged in.
 * Use for user-specific operations that don't need book ownership.
 */
export const authedMutation = customMutation(baseMutation, {
  args: { _adminKey: v.optional(v.string()) },
  input: async (ctx, { _adminKey }) => {
    const identity = await requireIdentity(ctx, _adminKey);
    return {
      ctx: { principalId: principalId(identity), isAdmin: isAdmin(identity), _adminKey },
      args: {},
    };
  },
});

/**
 * Context available in authedMutation handlers.
 */
export interface AuthedMutationCtx {
  principalId: string;
  isAdmin: boolean;
  /** Admin key for nested auth calls (undefined for normal users) */
  _adminKey?: string;
}

// ============================================================================
// Admin functions (require admin role)
// ============================================================================

/**
 * Admin mutation - requires user to be an admin.
 * Use for system management, dangerous operations.
 */
export const adminMutation = customMutation(baseMutation, {
  args: { _adminKey: v.optional(v.string()) },
  input: async (ctx, { _adminKey }) => {
    const identity = await requireAdmin(ctx, _adminKey);
    return { ctx: { principalId: principalId(identity) }, args: {} };
  },
});

/**
 * Admin query - requires user to be an admin.
 * Use for admin-only data access.
 */
export const adminQuery = customQuery(baseQuery, {
  args: { _adminKey: v.optional(v.string()) },
  input: async (ctx, { _adminKey }) => {
    const identity = await requireAdmin(ctx, _adminKey);
    return { ctx: { principalId: principalId(identity) }, args: {} };
  },
});

/**
 * Admin action - requires user to be an admin.
 * Use for admin-only background jobs.
 */
export const adminAction = customAction(baseAction, {
  args: { _adminKey: v.optional(v.string()) },
  input: async (ctx, { _adminKey }) => {
    const identity = await requireAdmin(ctx, _adminKey);
    return { ctx: { principalId: principalId(identity) }, args: {} };
  },
});

/**
 * Context available in admin function handlers.
 */
export interface AdminCtx {
  principalId: string;
}

// ============================================================================
// Public action (no auth, but explicit)
// ============================================================================

/**
 * Public action - no authentication required.
 * Use sparingly - makes it explicit that an action is public.
 */
export const publicAction = baseAction;

// ============================================================================
// Authed action (require login)
// ============================================================================

/**
 * Authed action - requires user to be logged in.
 * Use for user-specific actions that don't need book ownership.
 */
export const authedAction = customAction(baseAction, {
  args: { _adminKey: v.optional(v.string()) },
  input: async (ctx, { _adminKey }) => {
    const identity = await requireIdentity(ctx, _adminKey);
    return {
      ctx: { principalId: principalId(identity), isAdmin: isAdmin(identity), _adminKey },
      args: {},
    };
  },
});
