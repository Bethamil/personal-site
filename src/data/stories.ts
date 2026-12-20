type Story = {
  summary: string;
  steps: [string, string][];
};
export const stories: Record<string, Story> = {
  "ai-rag-api": {
    summary:
      "Ask a Drupal site a question and see which pages it used to answer.",
    steps: [
      [
        "Connect a chat client",
        "If your client already uses the OpenAI SDK, you can point it at Drupal. I kept the API compatible so you can keep using the same client.",
      ],
      [
        "Find the relevant text",
        "Drupal searches the site for passages that match the question. This is the retrieval part of RAG.",
      ],
      [
        "Send it to the model",
        "The model gets the question along with the passages Drupal found. If an answer looks odd, those passages are the first thing I’d check.",
      ],
      [
        "Check the answer",
        "The answer streams back as the model writes it. You can open the source pages and check the wording yourself.",
      ],
    ],
  },
  "ai-ckeditor-cefr": {
    summary: "Pick a reading level and rewrite a paragraph in CKEditor.",
    steps: [
      [
        "Select some text",
        "Highlight the part you want to change in CKEditor 5. You can leave the rest of the page alone.",
      ],
      [
        "Choose a level",
        "Pick a level on the CEFR scale, from A1 to C2. For example, you can ask for a B1 version of a complicated paragraph.",
      ],
      [
        "Read it back",
        "A simpler sentence can still say the wrong thing. Check the suggestion against the original before you put it back in the document.",
      ],
    ],
  },
  "llm-playground": {
    summary:
      "A small Gradio app I use to run the same prompt against different models.",
    steps: [
      [
        "Switch providers",
        "I can try the same question with another provider without changing the app I’m working on.",
      ],
      [
        "Adjust the temperature",
        "I keep the prompt the same, change the temperature and run it a few times. I’m interested in how much the answers vary, even with the same settings.",
      ],
      [
        "Test retrieval and tools",
        "I can also see what context the model gets from retrieval and try out tools over MCP.",
      ],
    ],
  },
  poker: {
    summary:
      "Planning poker for people who’d rather stay in the terminal. There’s a web version too.",
    steps: [
      [
        "Share a room",
        "Start a round and send the room link to your team. Nobody needs an account.",
      ],
      [
        "Vote",
        "I can vote from the command line while a colleague uses a browser. Socket.IO keeps us in the same round.",
      ],
      [
        "Reveal the estimates",
        "If I picked a two and you picked an eight, we’ve got something to talk about. You can also connect the room to Jira.",
      ],
    ],
  },
  forkai: {
    summary:
      "Tell ForKAI what’s left in the fridge and it’ll suggest a recipe.",
    steps: [
      [
        "List what you have",
        "Half an onion, two eggs and some leftover rice? Put those in.",
      ],
      [
        "See what comes out",
        "ForKAI generates a recipe and a picture of what the dish might look like.",
      ],
      [
        "Keep the good ones",
        "Save recipes in a private collection. If you’re missing an ingredient, you can add it to a shared shopping list.",
      ],
    ],
  },
  "nonce-generator": {
    summary:
      "Give Drupal scripts a fresh CSP nonce on every request, even when the page is cached.",
    steps: [
      [
        "Generate a nonce",
        "Drupal generates a new value for each request. The tricky part is keeping the value in the response header and the one in the HTML in sync.",
      ],
      [
        "Set the header",
        "The module adds the nonce to the script-src directive in the Content Security Policy header.",
      ],
      [
        "Update cached HTML",
        "The page might come from the cache, but the nonce belongs to this request. Plugins apply the current value to the script tags.",
      ],
    ],
  },
  "mattermost-logger": {
    summary:
      "Send Drupal errors to Mattermost and leave routine notices out of the chat.",
    steps: [
      [
        "Choose where logs go",
        "You can send different Drupal log channels to different Mattermost channels.",
      ],
      [
        "Set the severity",
        "Decide which messages to send for each channel. You might want every warning from one module and only errors from another.",
      ],
      [
        "Post to Mattermost",
        "The module sends the message through an incoming webhook. The colour of the attachment tells you how serious it is.",
      ],
    ],
  },
  "next-custom-tags": {
    summary:
      "Tell Next.js which pages need an update when content changes in Drupal.",
    steps: [
      [
        "Find what changed",
        "One Drupal article might appear on its own page, the homepage and a topic page. An edit can affect all three.",
      ],
      [
        "Get the cache tags",
        "Plugins extract custom tags from Drupal entities. There’s a separate module for menus, since a single menu change can affect the whole site.",
      ],
      [
        "Refresh the relevant pages",
        "Next.js uses the tags to revalidate the affected content on demand. You don’t have to wait for the next build.",
      ],
    ],
  },
  sketchrider: {
    summary: "Draw a track and see how long the rider stays on it.",
    steps: [
      ["Draw a line", "Whatever you draw on the canvas becomes the track."],
      [
        "Press play",
        "Gravity takes over. That little bump you drew might turn out to be quite a jump.",
      ],
      [
        "Have another go",
        "Change the line and try again. I wrote the simulation in TypeScript. It runs in the browser and works offline.",
      ],
    ],
  },
  tinyspark: {
    summary: "Short games in Dutch for kids under four, made for the iPad.",
    steps: [
      [
        "Pick a game",
        "The games cover colours, animals, numbers and the alphabet. Everything is in Dutch.",
      ],
      [
        "Tap the screen",
        "I made the touch targets big. A toddler should be able to tap the right animal even if their aim is a bit off.",
      ],
      [
        "Play a short round",
        "The rounds are short, so kids can stop after one game. I built TinySpark as a React web app you can add to the iPad home screen.",
      ],
    ],
  },
};
