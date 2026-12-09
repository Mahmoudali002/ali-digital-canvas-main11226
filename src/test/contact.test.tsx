import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "@/App";
import ContactForm from "@/components/contact/ContactForm";
import { ContentProvider } from "@/content/ContentProvider";
import { LocaleProvider } from "@/i18n/LocaleContext";
import type { ContactSubmissionInput, SanitizedContactSubmission } from "@/lib/contact-schema";
import type { ContactSubmitOutcome } from "@/services/contact-service";
import { handleContactRequest } from "../../server/contact-handler";
import type { EmailTransport } from "../../server/email-adapter";
import { SlidingWindowRateLimiter } from "../../server/rate-limiter";

function createJsonRequest(body: unknown, headers: Record<string, string> = {}): Request {
  return new Request("http://127.0.0.1/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

describe("Contact form UI & server-backed POST /api/contact handler", () => {
  it("validates required and malformed fields on the client in English and Arabic", async () => {
    const user = userEvent.setup();
    let submitted = false;
    const submitFn = async (): Promise<ContactSubmitOutcome> => {
      submitted = true;
      return { status: "delivered", id: "id-1" };
    };

    const { unmount } = render(
      <MemoryRouter>
        <LocaleProvider locale="en">
          <ContactForm submitFn={submitFn} />
        </LocaleProvider>
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: /Send Inquiry/i }));
    assert.equal(submitted, false);
    assert.ok(screen.getByText(/Please enter your full name/i));
    assert.ok(screen.getByText(/Please enter your email address/i));
    assert.ok(screen.getByText(/Please enter a subject/i));
    assert.ok(screen.getByText(/Please enter your message/i));
    unmount();

    render(
      <MemoryRouter>
        <LocaleProvider locale="ar">
          <ContactForm submitFn={submitFn} />
        </LocaleProvider>
      </MemoryRouter>,
    );

    await user.click(screen.getByRole("button", { name: /إرسال الرسالة/i }));
    assert.equal(submitted, false);
    assert.ok(screen.getByText(/يرجى إدخال الاسم الكامل/i));
    assert.ok(screen.getByText(/يرجى إدخال البريد الإلكتروني/i));
  });

  it("pre-fills subject from ?subject= query parameter and displays honest dry-run vs delivered banners", async () => {
    const user = userEvent.setup();

    const { unmount } = render(
      <ContentProvider>
        <MemoryRouter initialEntries={["/en/contact?subject=AI%20Strategy%20Inquiry"]}>
          <AppRoutes />
        </MemoryRouter>
      </ContentProvider>,
    );

    // The form is switched off on static hosting: WhatsApp and email are shown instead.
    await screen.findByRole("heading", { level: 1 });
    assert.equal(screen.queryByLabelText(/Subject/i), null);
    assert.ok(document.querySelector('a[href="https://wa.me/201064010060"]'));
    assert.ok(document.querySelector('a[href^="mailto:"]'));
    unmount();

    const captured: ContactSubmissionInput[] = [];
    const dryRunSubmit = async (payload: ContactSubmissionInput): Promise<ContactSubmitOutcome> => {
      captured.push(payload);
      return { status: "dry-run", id: "dry-123" };
    };

    const view = render(
      <MemoryRouter>
        <LocaleProvider locale="en">
          <ContactForm initialSubject="AI Agents" submitFn={dryRunSubmit} />
        </LocaleProvider>
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText(/Full Name/i), "Ahmed Hassan");
    await user.type(screen.getByLabelText(/Email Address/i), "ahmed@example.com");
    await user.type(
      screen.getByLabelText(/Message/i),
      "We would like to discuss automating our e-commerce operations with AI agents.",
    );
    await user.click(screen.getByRole("button", { name: /Send Inquiry/i }));

    assert.equal(captured.length, 1);
    assert.ok(await screen.findByText(/Local development mode/i));
    view.unmount();

    render(
      <MemoryRouter>
        <LocaleProvider locale="en">
          <ContactForm
            submitFn={async () => ({ status: "rate-limited", retryAfterSeconds: 60 })}
          />
        </LocaleProvider>
      </MemoryRouter>,
    );

    await user.type(screen.getByLabelText(/Full Name/i), "Nour Adel");
    await user.type(screen.getByLabelText(/Email Address/i), "nour@example.com");
    await user.type(screen.getByLabelText(/Subject/i), "Generative AI");
    await user.type(
      screen.getByLabelText(/Message/i),
      "Interested in a discovery workshop for our design and engineering team.",
    );
    await user.click(screen.getByRole("button", { name: /Send Inquiry/i }));

    assert.ok(await screen.findByText(/Too many submissions/i));
  });

  it("enforces HTTP method, content-type, server validation, honeypot, dwell time, rate limit, and email transport", async () => {
    const limiter = new SlidingWindowRateLimiter({ maxRequests: 3, windowMs: 60_000 });
    const sentPayloads: SanitizedContactSubmission[] = [];
    const mockTransport: EmailTransport = {
      async send(submission) {
        sentPayloads.push(submission);
        return { delivered: true, mode: "delivered", messageId: "msg-verified-1" };
      },
    };

    // 1. Non-POST returns 405
    const getRes = await handleContactRequest(new Request("http://127.0.0.1/api/contact"));
    assert.equal(getRes.status, 405);
    assert.equal(getRes.headers.get("Allow"), "POST");

    // 2. Non-JSON returns 415
    const textRes = await handleContactRequest(
      new Request("http://127.0.0.1/api/contact", {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: "hello",
      }),
      { rateLimiter: new SlidingWindowRateLimiter({ maxRequests: 10, windowMs: 60_000 }) },
    );
    assert.equal(textRes.status, 415);

    // 3. Server-side validation returns 400 with fieldErrors
    const badRes = await handleContactRequest(
      createJsonRequest({ fullName: "A", email: "not-an-email", subject: "Hi", message: "short" }),
      {
        clientIp: "10.0.0.2",
        rateLimiter: new SlidingWindowRateLimiter({ maxRequests: 10, windowMs: 60_000 }),
        transport: mockTransport,
      },
    );
    assert.equal(badRes.status, 400);
    const badJson = (await badRes.json()) as { ok: boolean; fieldErrors: Record<string, string> };
    assert.equal(badJson.ok, false);
    assert.equal(badJson.fieldErrors.fullName, "fullNameLength");
    assert.equal(badJson.fieldErrors.email, "emailInvalid");
    assert.equal(badJson.fieldErrors.subject, "subjectLength");
    assert.equal(badJson.fieldErrors.message, "messageLength");

    // 4. Honeypot spam submission silently returns 202 without invoking EmailTransport
    const spamRes = await handleContactRequest(
      createJsonRequest({
        fullName: "Spam Bot",
        email: "bot@spam.example",
        subject: "Buy links now",
        message: "This message should never reach the email provider.",
        website: "https://spam.example",
      }),
      {
        clientIp: "10.0.0.3",
        rateLimiter: new SlidingWindowRateLimiter({ maxRequests: 10, windowMs: 60_000 }),
        transport: mockTransport,
      },
    );
    assert.equal(spamRes.status, 202);
    assert.equal(sentPayloads.length, 0);

    // 5. Sub-human speed submission (< 1200ms dwell) silently returns 202 without calling transport
    const nowMs = 1_700_000_000_000;
    const fastRes = await handleContactRequest(
      createJsonRequest({
        fullName: "Fast Bot",
        email: "fast@bot.example",
        subject: "Instant submit",
        message: "Submitted in 200ms after render which indicates automation.",
        startedAt: nowMs - 200,
      }),
      {
        clientIp: "10.0.0.4",
        rateLimiter: new SlidingWindowRateLimiter({ maxRequests: 10, windowMs: 60_000 }),
        transport: mockTransport,
        now: () => nowMs,
      },
    );
    assert.equal(fastRes.status, 202);
    assert.equal(sentPayloads.length, 0);

    // 6. Valid submission succeeds with mock transport, then 4th request triggers 429 rate limit
    const validBody = {
      fullName: "Sara Mahmoud",
      email: "sara@company.example",
      subject: "AI Strategy Consultation",
      message: "Looking to explore an executive AI roadmap for our retail operations.",
      locale: "en",
      startedAt: nowMs - 10_000,
    };

    for (let i = 0; i < 3; i += 1) {
      const okRes = await handleContactRequest(createJsonRequest(validBody), {
        clientIp: "198.51.100.10",
        rateLimiter: limiter,
        transport: mockTransport,
        now: () => nowMs + i * 1000,
      });
      assert.equal(okRes.status, 200);
      const okJson = (await okRes.json()) as { ok: boolean; mode: string; id: string };
      assert.equal(okJson.ok, true);
      assert.equal(okJson.mode, "delivered");
      assert.equal(okJson.id, "msg-verified-1");
    }
    assert.equal(sentPayloads.length, 3);

    const throttledRes = await handleContactRequest(createJsonRequest(validBody), {
      clientIp: "198.51.100.10",
      rateLimiter: limiter,
      transport: mockTransport,
      now: () => nowMs + 4000,
    });
    assert.equal(throttledRes.status, 429);
    assert.ok(Number(throttledRes.headers.get("Retry-After")) > 0);

    // 7. Unconfigured server env transparently runs in dry-run mode (never claims live delivery)
    const dryRes = await handleContactRequest(createJsonRequest(validBody), {
      clientIp: "198.51.100.20",
      rateLimiter: new SlidingWindowRateLimiter({ maxRequests: 5, windowMs: 60_000 }),
      env: {},
      now: () => nowMs,
    });
    assert.equal(dryRes.status, 200);
    const dryJson = (await dryRes.json()) as { ok: boolean; mode: string };
    assert.equal(dryJson.ok, true);
    assert.equal(dryJson.mode, "dry-run");
  });
});
