import { createSignal, For, Show } from "./deps/solid-js-1.9.10.js";
import { render } from "./deps/solid-js-web-1.9.10.js";
import h from "./deps/solid-js-h-1.9.10.js";

const dummyReply = (text) => `This is a response to: ${text}`;

function App() {
  const [messages, setMessages] = createSignal([]);
  const [draft, setDraft] = createSignal("");
  let scrollRef;

  const scrollToBottom = () =>
    queueMicrotask(() => {
      if (scrollRef) scrollRef.scrollTop = scrollRef.scrollHeight;
    });

  const send = (e) => {
    e.preventDefault();
    const text = draft().trim();
    if (!text) return;
    setMessages((m) => [
      ...m,
      { role: "user", text },
      { role: "assistant", text: dummyReply(text) },
    ]);
    setDraft("");
    scrollToBottom();
  };

  const messageRow = (m) =>
    h(
      "div",
      {
        class:
          "px-3 py-2 " + (m.role === "user" ? "" : "bg-body-tertiary"),
        style: "white-space: pre-wrap; word-wrap: break-word;",
      },
      m.text
    );

  return h(
    "div",
    { class: "d-flex flex-column h-100" },
    h(
      "div",
      {
        ref: (el) => (scrollRef = el),
        class: "flex-grow-1 overflow-auto",
      },
      h(
        Show,
        {
          when: () => messages().length > 0,
          fallback: h(
            "div",
            { class: "text-muted text-center mt-3 p-3" },
            "Start the conversation…"
          ),
        },
        h(For, { each: messages }, messageRow)
      )
    ),
    h(
      "form",
      { class: "border-top p-2 d-flex gap-2", onSubmit: send },
      h("input", {
        type: "text",
        class: "form-control",
        placeholder: "Type a message…",
        value: draft,
        onInput: (e) => setDraft(e.currentTarget.value),
        autofocus: true,
      }),
      h(
        "button",
        {
          type: "submit",
          class: "btn btn-primary",
          disabled: () => !draft().trim(),
        },
        "Send"
      )
    )
  );
}

render(App, document.getElementById("app"));
