import type { Answer, Message, Preferences, Profile } from "./types";
import type { PreferencesInput, ProfileInput, SignupInput, LoginInput, ReportInput } from "./validation";

export interface ApiClientOptions {
  baseUrl: string;
  fetch?: typeof fetch;
  headers?: Record<string, string>;
}

export interface ApiResult<T> {
  ok: boolean;
  status: number;
  data: T | null;
  error: string | null;
}

export interface CheckoutResult {
  url: string | null;
  configured?: boolean;
}

export interface LikeResult {
  matched: boolean;
}

export interface SignupResult {
  ok: boolean;
  demo?: boolean;
}

function resolveBaseUrl(baseUrl: string): string {
  return baseUrl.replace(/\/+$/, "");
}

export function createApiClient(options: ApiClientOptions) {
  const baseUrl = resolveBaseUrl(options.baseUrl);
  const doFetch = options.fetch ?? fetch;
  const baseHeaders: Record<string, string> = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  async function request<T>(
    path: string,
    init: RequestInit & { expect?: "json" | "empty" } = {},
  ): Promise<ApiResult<T>> {
    const { expect = "json", ...rest } = init;
    let response: Response;
    try {
      response = await doFetch(`${baseUrl}${path}`, {
        ...rest,
        headers: { ...baseHeaders, ...(rest.headers as Record<string, string> | undefined) },
      });
    } catch (error) {
      return {
        ok: false,
        status: 0,
        data: null,
        error: error instanceof Error ? error.message : "Network request failed",
      };
    }

    if (expect === "empty") {
      return { ok: response.ok, status: response.status, data: null, error: null };
    }

    const payload = (await response.json().catch(() => null)) as
      | (T & { error?: string })
      | null;

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        data: null,
        error: payload?.error ?? `Request failed (${response.status})`,
      };
    }

    return { ok: true, status: response.status, data: payload, error: null };
  }

  return {
    signup(input: SignupInput) {
      return request<SignupResult>("/api/auth/signup", {
        method: "POST",
        body: JSON.stringify(input),
      });
    },
    login(input: LoginInput) {
      return request<SignupResult>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(input),
      });
    },
    logout() {
      return request<null>("/api/auth/logout", { method: "POST", expect: "empty" });
    },
    like(toUserId: string) {
      return request<LikeResult>("/api/likes", {
        method: "POST",
        body: JSON.stringify({ toUserId }),
      });
    },
    sendMessage(matchId: string, body: string) {
      return request<Message>("/api/messages", {
        method: "POST",
        body: JSON.stringify({ matchId, body }),
      });
    },
    updateProfile(input: ProfileInput) {
      return request<Profile>("/api/profile", {
        method: "PUT",
        body: JSON.stringify(input),
      });
    },
    updatePreferences(input: PreferencesInput) {
      return request<Preferences>("/api/preferences", {
        method: "PUT",
        body: JSON.stringify(input),
      });
    },
    saveAnswers(answers: Answer[]) {
      return request<{ ok: boolean }>("/api/answers", {
        method: "POST",
        body: JSON.stringify({ answers }),
      });
    },
    block(subjectId: string) {
      return request<{ ok: boolean }>("/api/safety", {
        method: "POST",
        body: JSON.stringify({ action: "block", subjectId }),
      });
    },
    report(input: ReportInput) {
      return request<{ ok: boolean }>("/api/safety", {
        method: "POST",
        body: JSON.stringify({ action: "report", ...input }),
      });
    },
    createCheckout() {
      return request<CheckoutResult>("/api/billing", { method: "POST" });
    },
  };
}

export type ApiClient = ReturnType<typeof createApiClient>;