"use client";

import { startTransition, useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { choosePassword, logIn, requestLink } from "@/lib/lms/actions/account";
import type { AdminState } from "@/lib/lms/actions/admin";

export function Submit({ children, className = "button" }: { children: ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return <button className={className} disabled={pending}>{pending ? "Please wait…" : children}</button>;
}

function Message({ state }: { state: { error?: string; ok?: string } | null }) {
  return <p className={state?.error ? "message error" : "message"} role={state?.error ? "alert" : "status"}>{state?.error ?? state?.ok}</p>;
}

export function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState(logIn, null);
  return (
    <form action={action} className="form">
      <Message state={state} />
      <input type="hidden" name="next" value={next} />
      <label htmlFor="email">Email address</label>
      <input id="email" name="email" type="email" autoComplete="username" required maxLength={190} defaultValue={state?.email} key={state?.email} />
      <label htmlFor="password">Password</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required maxLength={200} />
      <Submit>Log in</Submit>
    </form>
  );
}

export function LinkForm({ signUp, button }: { signUp?: boolean; button: string }) {
  const [state, action] = useActionState(requestLink, null);
  if (state?.ok) return <Message state={state} />;
  return (
    <form action={action} className="form">
      <Message state={state} />
      {signUp && <><label htmlFor="name">Full name</label><input id="name" name="name" autoComplete="name" required maxLength={80} /></>}
      <label htmlFor="email">Email address</label>
      <input id="email" name="email" type="email" autoComplete="email" required maxLength={190} defaultValue={state?.email} key={state?.email} />
      <Submit>{button}</Submit>
    </form>
  );
}

export function PasswordForm({ token, email }: { token: string; email: string }) {
  const [state, action] = useActionState(choosePassword, null);
  return (
    <form action={action} className="form">
      <Message state={state} />
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="username" autoComplete="username" value={email} readOnly />
      <label htmlFor="password">New password <span>(at least 10 characters)</span></label>
      <input id="password" name="password" type="password" autoComplete="new-password" required minLength={10} maxLength={200} />
      <Submit>Save password and log in</Submit>
    </form>
  );
}

/** A form that keeps what was typed after an error and shows the result underneath. */
export function AdminForm({ action, children, button, reset, className = "form" }: {
  action: (state: AdminState, form: FormData) => Promise<AdminState>;
  children?: ReactNode;
  button: string;
  /** Empty the form after a success, for forms that add something. */
  reset?: boolean;
  className?: string;
}) {
  const [state, dispatch, pending] = useActionState(action, null);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (reset && state?.ok) form.current?.reset();
  }, [reset, state]);
  return (
    <form
      ref={form}
      className={className}
      onSubmit={(e) => {
        e.preventDefault(); // React would otherwise empty the form after every save
        const data = new FormData(e.currentTarget);
        startTransition(() => dispatch(data));
      }}
    >
      {children}
      <div className="form-end"><button className="button small" disabled={pending}>{pending ? "Saving…" : button}</button><Message state={state} /></div>
      {state?.link && <input readOnly aria-label="Private link" value={state.link} onFocus={(e) => e.currentTarget.select()} />}
    </form>
  );
}

/** Asks for a second click before deleting. */
export function DeleteButton({ action, children, sure, yes = "Yes, delete" }: { action: () => Promise<void>; children: ReactNode; sure: string; yes?: string }) {
  const [asking, setAsking] = useState(false);
  if (!asking) return <button type="button" className="quiet danger" onClick={() => setAsking(true)}>{children}</button>;
  return (
    <form action={action} className="sure">
      <span role="alert">{sure}</span>
      <Submit className="quiet danger">{yes}</Submit>
      <button type="button" className="quiet" onClick={() => setAsking(false)}>Keep</button>
    </form>
  );
}
