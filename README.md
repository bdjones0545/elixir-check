# Check an Elixir download

Use Node.js 20 or later. Download the archive and manifest from the same [Elixir release](https://github.com/bdjones0545/elixir-releases/releases). Run this command in the directory with both files and the checker.

```sh
node check.mjs elixir-v0.4.2-alpha.tar.gz elixir-v0.4.2-alpha.manifest.json
```

The checker reads the files locally and compares the release name, required Node.js version, byte count and SHA-256 digest. It never extracts the archive or runs its contents. A match confirms agreement with the manifest. It cannot establish publisher identity.

If the check passes, follow the [installation guide](https://agentdoctormd.com/install?utm_source=github&utm_medium=readme&utm_campaign=elixir-check). Run `npm run doctor` inside the installed directory to check the agent setup. [Compare plans](https://agentdoctormd.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=elixir-check) if you need automatic recovery or more than one protected agent.

Run the offline tests with `node --test check.test.mjs`.

## License

[Apache License 2.0](LICENSE) · [Notice](NOTICE)
