# DeepSeek Harness

The agent can run commands that access all of this service's data, not only the selected workspace.
**Do not run this service alongside services you don't trust.** Other services on the same StartOS
server can access the agent while it is running without the web interface password.

## Documentation

- [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) — the upstream project's README,
  covering the agent, its tools, and its configuration.
- [DeepSeek API documentation](https://api-docs.deepseek.com/) — models, pricing, and how to create
  an API key.
- [Configure models](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/providers.md)
  — adding other providers and custom model APIs on the Models page.

## What you get on StartOS

- **The DeepSeek Harness web interface**, where you chat with the agent and watch it work.
- **A password on the addresses StartOS publishes.** Your browser asks for it when you open one of
  those addresses.
- **A workspace on your server** at `/data/projects` — every project folder you create, plus the files
  the agent writes, kept on your own disk and included in your backups.
- **Your chat history**, also kept on the server and backed up.
- **Your choice of model.** DeepSeek or another provider such as OpenAI or Anthropic, set up in the
  app's **Settings → Models**. Or a model you run yourself on this server with **Strata**,
  **llama.cpp**, **vLLM**, or **Ollama**, connected with one action.

Model requests go from your server straight to the provider you chose. Nothing sits in between.

## Using shared volumes as workspaces

StartOS shared volumes let you use folders from the server's storage, attached drives, or network shares as DeepSeek Harness workspaces. Each grant has its own read-only or read/write access mode.

**To grant a shared volume:**

1. In StartOS, go to **DeepSeek Harness → Shared Volumes**.
2. Grant a volume read-only or read/write.
3. Wait for the service to restart (a few seconds).
4. Open the **Web Interface** and start a new conversation.
5. In the folder picker, browse to `/mnt/volumes/<volume-name>` or enter the path directly (for example, `/mnt/volumes/development`) and select it.

The default workspace `/data/projects` still works and is recommended for most use. Shared volumes are optional and don't change the default behavior.

**Important: selecting a workspace does not isolate the agent.** Its shell can reach all granted folders and all of this service's data. A read/write grant lets the agent create, change and delete files in that folder. Grant only the folders you need, preferably read-only where sufficient. File contents used in conversations may go to the configured model provider.

**Offline or missing folders:** If a shared volume is offline when the service starts, it appears as an empty, unreadable placeholder. The service starts anyway, and the **Shared Volumes** health check names the unavailable volume. Once the volume is back online, restart the service to remount it.

**Renamed or revoked volumes:** Renaming a volume changes its path (`/mnt/volumes/<old-name>` becomes `/mnt/volumes/<new-name>`). Old conversations still point to the old path and will fail until you reselect the workspace. Revoking a volume removes its mount; old conversations pointing to it will fail. If you grant a different volume under the old name later, old conversations will point to the new volume's contents.

**CIFS (network share) limitations:** Network shares don't support normal file mode or owner changes. When the agent edits an existing file on a CIFS share, the write may report a permission error even though the file contents were saved. Check the actual file contents before retrying.

**Backups:** A StartOS backup of this service includes `/data/projects`, conversation history, settings and stored credentials, but **not shared volume contents**. Shared volumes are backed up separately as their own volumes. A restored shared volume is a new copy with a new ID and no grants: grant it again and reselect workspaces as needed. Uninstalling or rolling back this service leaves shared contents untouched.

## Getting set up

1. Run **Set Web Interface Password**. The service will not start until you do. Save what it gives
   you — the password is not shown again, and the username is always `admin`.
2. Open the **Web Interface** and enter `admin` and your password when the browser asks.
3. Choose your model:
   - **DeepSeek:** create an API key at [platform.deepseek.com](https://platform.deepseek.com/) and add
     credit (the API is paid). Paste the key when the app asks, or in **Settings → Models**.
   - **A model on this server:** see [Using a local model](#using-a-local-model).
4. Pick a workspace folder and start a conversation.

## Using DeepSeek Harness

### Web interface

Each conversation works in a workspace folder you choose. The folder picker opens on
`/data/projects` on your server — that is where your project folders live, and what your StartOS
backup captures. Keep your work there, in a folder you create with **New folder**; anything the agent
writes elsewhere in the container is lost when the service is rebuilt.

Conversations are saved too, so you can leave one and come back to it.

### Using a local model

**Strata, llama.cpp, vLLM, or Ollama on this server:**

1. Start the model server and wait until its model has loaded. Strata also needs its **API Key**
   action run once, so that it has a key to share.
2. Run **Connect Model Servers**, tick the server, and submit. DeepSeek Harness restarts.
3. In a conversation, open the model menu and pick a model under the server's name, for example
   **Strata (StartOS)**.

The server now also shows as a dependency of DeepSeek Harness, so StartOS tells you when it is
stopped. If you change the server's model later, run **Connect Model Servers** again to update the
list. Don't use the server's address from its Interfaces page in **Settings → Models**. Those
addresses can't be reached from inside DeepSeek Harness, so you get a "could not reach" error.

**A model server on another machine:**

1. In the web interface, open **Settings → Models → Add model provider → Custom model API**.
2. Fill in:
   - **Provider ID** — any short lowercase name, such as `lab`. It can't be changed later.
   - **Base URL** — the server's normal LAN address, ending in `/v1`.
   - **API protocol** — **OpenAI Chat Completions**.
   - **API key** — the server's key if it has one, otherwise anything (for example `none`). The field
     can't be left empty for this protocol.
3. Click **Fetch available models**, tick the model, click **Add selected**, then **Create provider**.
4. Pick the model from the model menu in a conversation.

### Actions

- **Set Web Interface Password** — generates the first password. **Reset Web Interface Password**
  replaces it for new requests without a restart. To lock out a device, reset the password and
  then restart the service to close its existing connection. Signing a device out in
  **Settings → Remote connection** does not change the StartOS password.
- **Connect Model Servers** — adds the models of Strata, llama.cpp, vLLM, or Ollama on this server to
  the model menu, or removes them when you untick a server. Run it again after changing a server's
  model.

Other model providers and their keys are managed in the app, under **Settings → Models**. The
providers named "(StartOS)" belong to **Connect Model Servers**: changes you make to them in the app
are undone the next time the service starts. Leave their API key field blank. StartOS supplies the
key, and a key typed there is removed on the next start.

Session logs are not uploaded to DeepSeek unless you turn on **Upload session log when using the
official model API** in **Settings → General**. The setting only applies to DeepSeek's own API.

## Limitations

- **Choose the HTTPS address.** StartOS checks the password on both HTTP and HTTPS addresses, but
  plain `http://` exposes the password, conversations and workspace traffic to anyone able to
  observe the connection.
- **Hosted providers charge per request.** The agent can use a lot of tokens on a single task, so
  keep an eye on your balance with the provider.
- **Small local models struggle as agents.** The agent leans on tool calling and long context. A small
  model may answer chat but fumble file edits and commands, so pick the largest model your hardware
  runs comfortably.
